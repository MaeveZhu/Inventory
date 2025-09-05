import React, { useState, useEffect } from 'react';
import { equipment, initialBookingRequests } from '../data/mockData';
import Toast from '../components/Toast';
import LoadingSpinner from '../components/LoadingSpinner';
import DemoHelper from '../components/DemoHelper';

// Types
interface BookingRequest {
  id: string;
  employeeName: string;
  cdsid: string;
  email: string;
  expectedReturnDate: string;
  purpose: string;
  items: {
    id: number;
    name: string;
    quantity: number;
    location: string;
  }[];
  location: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  assignments?: { [itemId: number]: string[] };
}

interface CheckedOutItem {
  id: string;
  employeeName: string;
  cdsid: string;
  itemName: string;
  models: string[];
  expectedReturnDate: string;
  checkedOutDate: string;
  status: 'checked_out' | 'overdue';
}

interface EquipmentItem {
    id: number;
    name: string;
    category: string;
    available: number;
    total: number;
    location: string;
    models: string[];
  status: 'Available' | 'Checked Out' | 'Maintenance';
}

// Item Assignment Modal Component
interface ItemAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: BookingRequest;
  onConfirm: (requestId: string, assignments: { [itemId: number]: string[] }) => void;
}

const ItemAssignmentModal: React.FC<ItemAssignmentModalProps> = ({
  isOpen,
  onClose,
  request,
  onConfirm
}) => {
  const [assignments, setAssignments] = useState<{ [itemId: number]: string[] }>({});

  useEffect(() => {
    // Initialize assignments for each requested item
    const initialAssignments: { [itemId: number]: string[] } = {};
    if (request.items && request.items.length > 0) {
      request.items.forEach(item => {
        initialAssignments[item.id] = [];
      });
    }
    setAssignments(initialAssignments);
  }, [request]);

  const handleModelSelection = (itemId: number, model: string, isSelected: boolean) => {
    setAssignments(prev => ({
      ...prev,
      [itemId]: isSelected 
        ? [...(prev[itemId] || []), model]
        : (prev[itemId] || []).filter(m => m !== model)
    }));
  };

  const handleConfirm = () => {
    // Validate that all items have required assignments
    if (!request.items || request.items.length === 0) {
      alert('No items to assign.');
      return;
    }

    const isValid = request.items.every(item => 
      assignments[item.id] && assignments[item.id].length >= item.quantity
    );

    if (!isValid) {
      alert('Please assign the required number of models for each item.');
      return;
    }

    onConfirm(request.id, assignments);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="jlr-modal-overlay">
      <div className="jlr-modal-content p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-800">Assign Equipment</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

      <div className="mb-6">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Request Details</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Employee:</span>
                <p className="text-green-800">{request.employeeName} ({request.cdsid})</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">Expected Return:</span>
                <p className="text-green-800">{new Date(request.expectedReturnDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {request.items && request.items.length > 0 ? request.items.map(requestedItem => {
            const equipmentItem = equipment.find(eq => eq.id === requestedItem.id);
            if (!equipmentItem) return null;

            return (
              <div key={requestedItem.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-green-800">{requestedItem.name}</h4>
                    <p className="text-sm text-gray-600">Requested: {requestedItem.quantity} units</p>
                    <p className="text-sm text-gray-600">Available: {equipmentItem.available} units</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Selected: {assignments[requestedItem.id]?.length || 0}/{requestedItem.quantity}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {equipmentItem.models.slice(0, equipmentItem.available).map(model => (
                    <label key={model} className="flex items-center space-x-2 p-2 border rounded hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={assignments[requestedItem.id]?.includes(model) || false}
                        onChange={(e) => handleModelSelection(requestedItem.id, model, e.target.checked)}
                        disabled={!assignments[requestedItem.id]?.includes(model) && (assignments[requestedItem.id]?.length || 0) >= requestedItem.quantity}
                        className="text-green-600 focus:ring-green-500"
                      />
                      <span className="text-sm">{model}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No items in this request</p>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="jlr-button-primary"
          >
            Confirm Assignment
          </button>
        </div>
      </div>
    </div>
  );
};

// Pending Requests Component
interface PendingRequestsProps {
  requests: BookingRequest[];
  onApprove: (request: BookingRequest) => void;
  onDeny: (requestId: string) => void;
}

const PendingRequests: React.FC<PendingRequestsProps> = ({ requests, onApprove, onDeny }) => {
  return (
    <div className="jlr-card p-6">
      <h2 className="text-xl font-bold text-green-800 mb-4">
        Pending Requests ({requests.length})
      </h2>
      
      {requests.length === 0 ? (
          <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500 text-lg">No pending requests</p>
          <p className="text-gray-400 text-sm mt-2">New requests will appear here when employees submit them</p>
          </div>
        ) : (
        <div className="overflow-x-auto">
          <table className="jlr-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>CDSID</th>
                <th>Items Requested</th>
                <th>Expected Return</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request.id} className="jlr-slide-up">
                  <td className="font-medium text-green-800">{request.employeeName}</td>
                  <td className="text-gray-600">{request.cdsid}</td>
                  <td>
                    <div className="space-y-1">
                      {request.items && request.items.length > 0 ? (
                        request.items.map(item => (
                          <div key={item.id} className="text-sm">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-gray-500 ml-2">(Qty: {item.quantity})</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-gray-500">No items specified</div>
        )}
      </div>
                  </td>
                  <td className="text-gray-600">
                    {new Date(request.expectedReturnDate).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onApprove(request)}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-sm hover:shadow-md"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onDeny(request.id)}
                        className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm hover:shadow-md"
                      >
                        Deny
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Equipment Status Component
interface EquipmentStatusProps {
  equipment: EquipmentItem[];
}

const EquipmentStatus: React.FC<EquipmentStatusProps> = ({ equipment }) => {
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredEquipment = equipment.filter(item => {
    const locationMatch = locationFilter === 'All' || item.location === locationFilter;
    const statusMatch = statusFilter === 'All' || item.status === statusFilter;
    return locationMatch && statusMatch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available':
        return 'jlr-badge-success';
      case 'Checked Out':
        return 'jlr-badge-warning';
      case 'Maintenance':
        return 'jlr-badge-error';
      default:
        return 'jlr-badge-info';
    }
  };

  return (
    <div className="jlr-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-green-800">Equipment Status</h2>
        
        <div className="flex space-x-4">
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm"
          >
            <option value="All">All Locations</option>
            <option value="New Bund">New Bund</option>
            <option value="RDC">RDC</option>
          </select>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Checked Out">Checked Out</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="jlr-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Available/Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredEquipment.map(item => (
              <tr key={item.id} className="jlr-slide-up">
                <td>
        <div>
                    <div className="font-medium text-green-800">{item.name}</div>
                    <div className="text-sm text-gray-500">{item.category}</div>
                  </div>
                </td>
                <td className="text-gray-600">{item.location}</td>
                <td>
                  <div className="flex items-center space-x-1">
                    <span className={`font-bold text-lg ${item.available === 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {item.available}
                    </span>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-500">{item.total}</span>
        </div>
                </td>
                <td>
                  <span className={`jlr-badge ${getStatusBadge(item.status)}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        </div>
  );
};

// Main Manager Portal Component
const ManagerPortal: React.FC = () => {
  const [pendingRequests, setPendingRequests] = useState<BookingRequest[]>([]);
  const [checkedOutItems, setCheckedOutItems] = useState<CheckedOutItem[]>([]);
  const [overdueItems, setOverdueItems] = useState<CheckedOutItem[]>([]);
  const [equipmentItems, setEquipmentItems] = useState<EquipmentItem[]>([]);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<BookingRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; isVisible: boolean }>({
    message: '',
    type: 'info',
    isVisible: false
  });

  // Show toast notification
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, isVisible: true });
  };

  // Demo helper functions
  const resetDemoData = () => {
    localStorage.removeItem('pendingRequests');
    localStorage.removeItem('checkedOutItems');
    localStorage.removeItem('equipmentStatus');
    setPendingRequests([]);
    setCheckedOutItems([]);
    setOverdueItems([]);
    showToast('Demo data reset successfully', 'success');
  };

  const addSampleData = () => {
    const sampleRequests = [
      {
        id: 'REQ_DEMO_' + Date.now(),
        employeeName: 'Demo User',
        cdsid: 'DEMO001',
        email: 'demo@jlr.com',
        expectedReturnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        purpose: 'Demo equipment request',
        items: [
          { id: 1, name: 'Impact Wrench Set', quantity: 1, location: 'New Bund' }
        ],
        location: 'New Bund',
        status: 'pending' as const,
        submittedDate: new Date().toISOString(),
        assignments: {}
      }
    ];
    
    const existingRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    localStorage.setItem('pendingRequests', JSON.stringify([...existingRequests, ...sampleRequests]));
    setPendingRequests(prev => [...prev, ...sampleRequests]);
    showToast('Sample request added', 'success');
  };

  // Initialize data on component mount
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      // Load pending requests
      const storedRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
      const allRequests = [...initialBookingRequests, ...storedRequests].filter(req => req.status === 'pending');
      setPendingRequests(allRequests);

    // Load checked out items (mock data)
    const mockCheckedOut: CheckedOutItem[] = [
      {
        id: 'CO_001',
        employeeName: 'Michael Brown',
        cdsid: 'EMP003',
        itemName: 'Impact Wrench Set',
        models: ['DW-300A', 'DW-300B'],
        expectedReturnDate: '2024-01-18',
        checkedOutDate: '2024-01-10',
        status: 'checked_out'
      },
      {
        id: 'CO_002',
        employeeName: 'Emma Davis',
        cdsid: 'EMP004',
        itemName: 'Safety Helmet',
        models: ['SH-001'],
        expectedReturnDate: '2024-01-22',
        checkedOutDate: '2024-01-12',
        status: 'checked_out'
      },
      {
        id: 'CO_003',
        employeeName: 'John Smith',
        cdsid: 'EMP001',
        itemName: 'OBD2 Scanner',
        models: ['OBD-PRO-001'],
        expectedReturnDate: '2024-01-25',
        checkedOutDate: '2024-01-15',
        status: 'checked_out'
      }
    ];

    // Mock overdue items
    const mockOverdue: CheckedOutItem[] = [
      {
        id: 'OV_001',
        employeeName: 'Alice Johnson',
        cdsid: 'EMP002',
        itemName: 'Torque Wrench Set',
        models: ['TW-100A'],
        expectedReturnDate: '2024-01-05',
        checkedOutDate: '2023-12-20',
        status: 'overdue'
      },
      {
        id: 'OV_002',
        employeeName: 'Michael Brown',
        cdsid: 'EMP003',
        itemName: 'Multimeter Digital',
        models: ['MM-500A', 'MM-500B'],
        expectedReturnDate: '2024-01-08',
        checkedOutDate: '2023-12-28',
        status: 'overdue'
      }
    ];

    setCheckedOutItems(mockCheckedOut);
    setOverdueItems(mockOverdue);

    // Initialize equipment with status
    const equipmentWithStatus = equipment.map(item => ({
      ...item,
      status: item.available === 0 ? 'Checked Out' : 
              Math.random() > 0.9 ? 'Maintenance' : 'Available'
    } as EquipmentItem));
    
    setEquipmentItems(equipmentWithStatus);
    setIsLoading(false);
    }, 1000); // 1 second loading delay
  }, []);

  const handleApprove = (request: BookingRequest) => {
    setSelectedRequest(request);
    setShowAssignmentModal(true);
  };

  const handleDeny = (requestId: string) => {
    // Update request status to rejected
    const updatedRequests = pendingRequests.map(req =>
      req.id === requestId ? { ...req, status: 'rejected' as const } : req
    );
    
    // Remove from pending requests
    setPendingRequests(updatedRequests.filter(req => req.status === 'pending'));
    
    // Update localStorage
    const allRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    const updatedAllRequests = allRequests.map((req: BookingRequest) =>
      req.id === requestId ? { ...req, status: 'rejected' } : req
    );
    localStorage.setItem('pendingRequests', JSON.stringify(updatedAllRequests));

    showToast('Request denied successfully', 'info');
  };

  const handleConfirmAssignment = (requestId: string, assignments: { [itemId: number]: string[] }) => {
    if (!selectedRequest) return;

    // Create checked out items
    const newCheckedOutItems: CheckedOutItem[] = [];
    
    selectedRequest.items.forEach(item => {
      const assignedModels = assignments[item.id] || [];
      if (assignedModels.length > 0) {
        newCheckedOutItems.push({
          id: `CO_${Date.now()}_${item.id}`,
          employeeName: selectedRequest.employeeName,
          cdsid: selectedRequest.cdsid,
          itemName: item.name,
          models: assignedModels,
          expectedReturnDate: selectedRequest.expectedReturnDate,
          checkedOutDate: new Date().toISOString(),
          status: 'checked_out'
        });
      }
    });

    // Update states
    setCheckedOutItems(prev => [...prev, ...newCheckedOutItems]);
    setPendingRequests(prev => prev.filter(req => req.id !== requestId));

    // Update equipment availability
    setEquipmentItems(prev => prev.map(eq => {
      const requestedItem = selectedRequest.items.find(item => item.id === eq.id);
      if (requestedItem && assignments[eq.id]) {
        return {
          ...eq,
          available: Math.max(0, eq.available - assignments[eq.id].length)
        };
      }
      return eq;
    }));

    // Update localStorage
    const allRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    const updatedAllRequests = allRequests.map((req: BookingRequest) =>
      req.id === requestId ? { ...req, status: 'approved', assignments } : req
    );
    localStorage.setItem('pendingRequests', JSON.stringify(updatedAllRequests));

    // Store checked out items
    const existingCheckedOut = JSON.parse(localStorage.getItem('checkedOutItems') || '[]');
    localStorage.setItem('checkedOutItems', JSON.stringify([...existingCheckedOut, ...newCheckedOutItems]));

    showToast(`Items assigned to ${selectedRequest.employeeName}`, 'success');
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-96">
          <LoadingSpinner size="lg" text="Loading Manager Dashboard..." />
        </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-green-800">Manager Dashboard</h1>
        <div className="text-sm text-gray-600">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Dashboard Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Pending Requests Section */}
        <div className="xl:col-span-2">
          <PendingRequests
            requests={pendingRequests}
            onApprove={handleApprove}
            onDeny={handleDeny}
          />
        </div>

        {/* Status Summary */}
        <div className="space-y-6">
          {/* Checked Out Items */}
          <div className="jlr-card p-4">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
              Checked Out Items ({checkedOutItems.length})
            </h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {checkedOutItems.slice(0, 4).map(item => (
                <div key={item.id} className="text-sm">
                  <div className="font-medium">{item.itemName}</div>
                  <div className="text-gray-600 text-xs">{item.employeeName} - Return: {new Date(item.expectedReturnDate).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Overdue Items */}
          <div className="jlr-card p-4">
            <h3 className="text-lg font-semibold text-red-600 mb-3">
              Overdue Items ({overdueItems.length})
            </h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {overdueItems.map(item => (
                <div key={item.id} className="text-sm">
                  <div className="font-medium text-red-600">{item.itemName}</div>
                  <div className="text-red-500 text-xs">{item.employeeName} - Due: {new Date(item.expectedReturnDate).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Status */}
      <div className="mb-8">
        <EquipmentStatus equipment={equipmentItems} />
        </div>

      {/* Item Assignment Modal */}
      {selectedRequest && (
        <ItemAssignmentModal
          isOpen={showAssignmentModal}
          onClose={() => {
            setShowAssignmentModal(false);
            setSelectedRequest(null);
          }}
          request={selectedRequest}
          onConfirm={handleConfirmAssignment}
        />
      )}

      {/* Demo Helper */}
      <DemoHelper 
        onReset={resetDemoData}
        onAddSampleData={addSampleData}
      />

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
};

export default ManagerPortal;