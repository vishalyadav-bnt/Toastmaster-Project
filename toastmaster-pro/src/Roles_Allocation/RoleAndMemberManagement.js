import React, { useState, useEffect } from 'react';
import './RoleManage.css';
import Swal from 'sweetalert2';

function RoleAndMemberManagement({ meeting, evaluatorCount, onSave, onCancel }) {
    const [roles, setRoles] = useState([]);
    const [filteredRoles, setFilteredRoles] = useState([]);
    const [members, setMembers] = useState([]);
    const [filteredMembers, setFilteredMembers] = useState([]);
    const [selectedRoles, setSelectedRoles] = useState([]);
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [newRole, setNewRole] = useState('');
    const [error, setError] = useState('');
    const [roleSearchQuery, setRoleSearchQuery] = useState('');
    const [memberSearchQuery, setMemberSearchQuery] = useState('');
    const [allocatedRoles, setAllocatedRoles] = useState(0);
    const [allocationDetails, setAllocationDetails] = useState([]);

    const roleLimit = meeting.roleCount;

    useEffect(() => {
        setRoles(meeting.roles || []);
        setFilteredRoles(meeting.roles || []);
    }, [meeting.roles]);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/member');
                if (!response.ok) {
                    throw new Error('Failed to fetch members');
                }
                const data = await response.json();
                setMembers(data);
                setFilteredMembers(data);
            } catch (error) {
                setError(error.message);
            }
        };

        fetchMembers();
    }, []);

    useEffect(() => {
        const filtered = roles.filter(role =>
            role.toLowerCase().includes(roleSearchQuery.toLowerCase())
        );
        setFilteredRoles(filtered);
    }, [roleSearchQuery, roles]);

    useEffect(() => {
        const filtered = members.filter(member =>
            member.firstName.toLowerCase().includes(memberSearchQuery.toLowerCase())
        );
        setFilteredMembers(filtered);
    }, [memberSearchQuery, members]);

    const handleAddRole = () => {
        if (newRole) {
            const newRoleObject = {
                roleId: roles.length + 1,
                roleName: newRole,
                description: '',
            };
            setRoles([...roles, newRoleObject]);
            setFilteredRoles([...filteredRoles, newRoleObject]);
            setNewRole('');
        }
    };

    const toggleRoleSelection = (role) => {
        if (selectedRoles.includes(role)) {
            setSelectedRoles(selectedRoles.filter(r => r !== role));
        } else {
            setSelectedRoles([...selectedRoles, role]);
        }
    };

    const toggleMemberSelection = (member) => {
        if (selectedMembers.includes(member)) {
            setSelectedMembers(selectedMembers.filter(m => m !== member));
        } else {
            setSelectedMembers([...selectedMembers, member]);
        }
    };

    const handleAllocateRoles = async () => {
        if (selectedRoles.length === 0 || selectedMembers.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Data',
                text: 'Please select at least one role and one member.',
            });
            return;
        } else if (allocatedRoles >= roleLimit) {
            Swal.fire({
                icon: 'warning',
                title: 'Limit Reached',
                text: 'The count of the meeting roles is complete.',
            });
            return;
        }

        // Check for multiple roles assigned to a single member
        const memberRoleCount = {};
        selectedMembers.forEach(member => {
            memberRoleCount[member.memberID] = 0;
        });

        selectedRoles.forEach(() => {
            selectedMembers.forEach(member => {
                memberRoleCount[member.memberID]++;
            });
        });

        const membersWithMultipleRoles = Object.keys(memberRoleCount).filter(memberID => memberRoleCount[memberID] > 1);

        if (membersWithMultipleRoles.length > 0) {
            const memberNames = selectedMembers
                .filter(member => membersWithMultipleRoles.includes(member.memberID.toString()))
                .map(member => member.firstName)
                .join(', ');

            Swal.fire({
                icon: 'warning',
                title: 'Multiple Roles Warning',
                text: `The following members are being assigned more than one role: ${memberNames}. Are you sure you want to continue?`,
                showCancelButton: true,
                confirmButtonText: 'Yes, continue',
                cancelButtonText: 'No, cancel',
            }).then(result => {
                if (result.isConfirmed) {
                    proceedWithAllocation();
                }
            });
        } else {
            proceedWithAllocation();
        }
    };

    const proceedWithAllocation = async () => {
        let newAllocatedRoles = allocatedRoles;
        const newAllocations = [];

        for (let role of selectedRoles) {
            if (newAllocatedRoles >= roleLimit) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Role Allocation Limit Reached',
                    text: 'You have reached the maximum allowed role allocation.',
                });
                return;
            }
            newAllocatedRoles++;
        }

        for (let member of selectedMembers) {
            for (let role of selectedRoles) {
                newAllocations.push({
                    roleAssignmentID: 0,
                    role: role,
                    meetingId: meeting.meetingId,
                    memberID: member.memberID,
                    meeting: {
                        meetingId: meeting.meetingId
                    },
                    member: {
                        memberID: member.memberID
                    },
                });
            }
        }

        try {
            const response = await fetch('http://localhost:8080/api/roles/roleallocation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newAllocations),
            });
            if (!response.ok) {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Something went wrong!',
                    footer: '<a href="#">Why do I have this issue?</a>',
                });
                return;
            }

            setAllocatedRoles(newAllocatedRoles);
            setAllocationDetails([...allocationDetails, ...newAllocations]);
            setFilteredRoles(filteredRoles.filter(role => !selectedRoles.includes(role)));

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Roles allocated successfully to selected members!',
            });
            setSelectedRoles([]);
            setSelectedMembers([]);
        } catch (error) {
            setError(error.message);
        }
    };

    const handleCancel = () => {
        setSelectedRoles([]);
        setSelectedMembers([]);
        setAllocationDetails([]);
        onCancel();
    };

    return (
        <div className="form-overlayy">
            <div className="form-containery">
                <h2>Role and Member Management</h2>
                {error && <div className="error">{error}</div>}

                <div style={{ marginBottom: '20px' }}>
                    <input
                        type="text"
                        placeholder="Search roles by name..."
                        value={roleSearchQuery}
                        onChange={(e) => setRoleSearchQuery(e.target.value)}
                        style={{ marginRight: '10px', padding: '10px', width: '45%', borderRadius: 10 }}
                    />
                    <input
                        type="text"
                        placeholder="Search members by name..."
                        value={memberSearchQuery}
                        onChange={(e) => setMemberSearchQuery(e.target.value)}
                        style={{ padding: '10px', width: '45%', borderRadius: 10 }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ width: '45%', maxHeight: '300px', overflowY: 'auto', paddingLeft: '20px' }}>
                        <h2>Roles</h2>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                            {filteredRoles.length > 0 ? (
                                filteredRoles.map((role, index) => (
                                    <li
                                        key={index}
                                        onClick={() => toggleRoleSelection(role)}
                                        style={{
                                            padding: '10px',
                                            cursor: 'pointer',
                                            backgroundColor: selectedRoles.includes(role) ? '#f0f0f0' : 'transparent',
                                            borderBottom: '1px solid #ddd',
                                            borderRadius: 10,
                                            marginBottom: '5px',
                                        }}>
                                        {role}
                                    </li>
                                ))
                            ) : (
                                <li>No roles found</li>
                            )}
                        </ul>
                    </div>

                    <div style={{ width: '45%', maxHeight: '300px', overflowY: 'auto', paddingLeft: '20px' }}>
                        <h2>Members</h2>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                            {filteredMembers.length > 0 ? (
                                filteredMembers.map((member) => (
                                    <li
                                        key={member.memberID}
                                        onClick={() => toggleMemberSelection(member)}
                                        style={{
                                            padding: '10px',
                                            cursor: 'pointer',
                                            backgroundColor: selectedMembers.includes(member) ? '#f0f0f0' : 'transparent',
                                            borderBottom: '1px solid #ddd',
                                            borderRadius: 10,
                                            marginBottom: '5px',
                                        }}>
                                        {member.firstName}
                                    </li>
                                ))
                            ) : (
                                <li>No members found</li>
                            )}
                        </ul>
                    </div>

                    <div style={{ width: '45%', maxHeight: '300px', overflowY: 'auto', paddingLeft: '20px' }}>
                        <h2>Selected Role and Members</h2>
                        <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '10px' }}>
                            <thead>
                                <tr>
                                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Role</th>
                                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Member</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allocationDetails.length > 0 ? (
                                    allocationDetails.map((allocation, index) => (
                                        <tr key={index}>
                                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{allocation.role}</td>
                                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                                {members.find(member => member.memberID === allocation.memberID)?.firstName || 'N/A'}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="2" style={{ border: '1px solid #ddd', padding: '8px' }}>
                                            No role or member selected
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <button
                    onClick={handleAllocateRoles}
                    style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}
                >
                    Allocate Selected Roles
                </button>
                <button type="button" onClick={handleCancel} style={{ marginTop: 10 }}>Close</button>
            </div>
        </div>
    );
}

export default RoleAndMemberManagement;
