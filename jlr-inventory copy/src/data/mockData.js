export const locations = ["New Bund", "RDC"];

export const categories = ["Power Tools", "Safety Equipment", "Diagnostic Tools", "Workshop Tools"];

export const equipment = [
  // New Bund Location
  { 
    id: 1, 
    name: "Impact Wrench Set", 
    category: "Power Tools", 
    available: 5, 
    total: 8, 
    location: "New Bund", 
    models: ["DW-300A", "DW-300B", "DW-300C", "DW-300D", "DW-300E", "DW-300F", "DW-300G", "DW-300H"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 2, 
    name: "Safety Helmet", 
    category: "Safety Equipment", 
    available: 12, 
    total: 15, 
    location: "New Bund", 
    models: ["SH-001", "SH-002", "SH-003", "SH-004", "SH-005", "SH-006", "SH-007", "SH-008", "SH-009", "SH-010", "SH-011", "SH-012", "SH-013", "SH-014", "SH-015"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 3, 
    name: "OBD2 Scanner", 
    category: "Diagnostic Tools", 
    available: 3, 
    total: 5, 
    location: "New Bund", 
    models: ["OBD-PRO-001", "OBD-PRO-002", "OBD-PRO-003", "OBD-PRO-004", "OBD-PRO-005"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 4, 
    name: "Torque Wrench Set", 
    category: "Workshop Tools", 
    available: 7, 
    total: 10, 
    location: "New Bund", 
    models: ["TW-100A", "TW-100B", "TW-100C", "TW-100D", "TW-100E", "TW-100F", "TW-100G", "TW-100H", "TW-100I", "TW-100J"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 5, 
    name: "Safety Goggles", 
    category: "Safety Equipment", 
    available: 20, 
    total: 25, 
    location: "New Bund", 
    models: ["SG-001", "SG-002", "SG-003", "SG-004", "SG-005", "SG-006", "SG-007", "SG-008", "SG-009", "SG-010", "SG-011", "SG-012", "SG-013", "SG-014", "SG-015", "SG-016", "SG-017", "SG-018", "SG-019", "SG-020", "SG-021", "SG-022", "SG-023", "SG-024", "SG-025"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 6, 
    name: "Electric Drill", 
    category: "Power Tools", 
    available: 4, 
    total: 6, 
    location: "New Bund", 
    models: ["ED-200A", "ED-200B", "ED-200C", "ED-200D", "ED-200E", "ED-200F"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 7, 
    name: "Multimeter Digital", 
    category: "Diagnostic Tools", 
    available: 8, 
    total: 12, 
    location: "New Bund", 
    models: ["MM-500A", "MM-500B", "MM-500C", "MM-500D", "MM-500E", "MM-500F", "MM-500G", "MM-500H", "MM-500I", "MM-500J", "MM-500K", "MM-500L"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 8, 
    name: "Socket Wrench Set", 
    category: "Workshop Tools", 
    available: 6, 
    total: 8, 
    location: "New Bund", 
    models: ["SW-150A", "SW-150B", "SW-150C", "SW-150D", "SW-150E", "SW-150F", "SW-150G", "SW-150H"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 9, 
    name: "Air Compressor", 
    category: "Power Tools", 
    available: 2, 
    total: 3, 
    location: "New Bund", 
    models: ["AC-400A", "AC-400B", "AC-400C"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 10, 
    name: "Engine Diagnostic Kit", 
    category: "Diagnostic Tools", 
    available: 1, 
    total: 2, 
    location: "New Bund", 
    models: ["EDK-PRO-001", "EDK-PRO-002"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },

  // RDC Location
  { 
    id: 11, 
    name: "Impact Wrench Set", 
    category: "Power Tools", 
    available: 3, 
    total: 5, 
    location: "RDC", 
    models: ["DW-300A", "DW-300B", "DW-300C", "DW-300D", "DW-300E"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 12, 
    name: "Safety Helmet", 
    category: "Safety Equipment", 
    available: 8, 
    total: 12, 
    location: "RDC", 
    models: ["SH-001", "SH-002", "SH-003", "SH-004", "SH-005", "SH-006", "SH-007", "SH-008", "SH-009", "SH-010", "SH-011", "SH-012"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 13, 
    name: "OBD2 Scanner", 
    category: "Diagnostic Tools", 
    available: 2, 
    total: 4, 
    location: "RDC", 
    models: ["OBD-PRO-001", "OBD-PRO-002", "OBD-PRO-003", "OBD-PRO-004"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 14, 
    name: "Torque Wrench Set", 
    category: "Workshop Tools", 
    available: 5, 
    total: 7, 
    location: "RDC", 
    models: ["TW-100A", "TW-100B", "TW-100C", "TW-100D", "TW-100E", "TW-100F", "TW-100G"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 15, 
    name: "Safety Goggles", 
    category: "Safety Equipment", 
    available: 15, 
    total: 20, 
    location: "RDC", 
    models: ["SG-001", "SG-002", "SG-003", "SG-004", "SG-005", "SG-006", "SG-007", "SG-008", "SG-009", "SG-010", "SG-011", "SG-012", "SG-013", "SG-014", "SG-015", "SG-016", "SG-017", "SG-018", "SG-019", "SG-020"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 16, 
    name: "Electric Drill", 
    category: "Power Tools", 
    available: 3, 
    total: 5, 
    location: "RDC", 
    models: ["ED-200A", "ED-200B", "ED-200C", "ED-200D", "ED-200E"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 17, 
    name: "Multimeter Digital", 
    category: "Diagnostic Tools", 
    available: 6, 
    total: 9, 
    location: "RDC", 
    models: ["MM-500A", "MM-500B", "MM-500C", "MM-500D", "MM-500E", "MM-500F", "MM-500G", "MM-500H", "MM-500I"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 18, 
    name: "Socket Wrench Set", 
    category: "Workshop Tools", 
    available: 4, 
    total: 6, 
    location: "RDC", 
    models: ["SW-150A", "SW-150B", "SW-150C", "SW-150D", "SW-150E", "SW-150F"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 19, 
    name: "Air Compressor", 
    category: "Power Tools", 
    available: 1, 
    total: 2, 
    location: "RDC", 
    models: ["AC-400A", "AC-400B"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  },
  { 
    id: 20, 
    name: "Engine Diagnostic Kit", 
    category: "Diagnostic Tools", 
    available: 2, 
    total: 3, 
    location: "RDC", 
    models: ["EDK-PRO-001", "EDK-PRO-002", "EDK-PRO-003"],
    manager: { name: "M. Zhu", cdsid: "mzhu12" }
  }
];

export const users = [
  { cdsid: "EMP001", name: "John Smith", email: "john.smith@jlr.com", role: "employee" },
  { cdsid: "EMP002", name: "Alice Johnson", email: "alice.johnson@jlr.com", role: "employee" },
  { cdsid: "EMP003", name: "Michael Brown", email: "michael.brown@jlr.com", role: "employee" },
  { cdsid: "EMP004", name: "Emma Davis", email: "emma.davis@jlr.com", role: "employee" },
  { cdsid: "MGR001", name: "Sarah Wilson", email: "sarah.wilson@jlr.com", role: "manager" },
  { cdsid: "MGR002", name: "David Chen", email: "david.chen@jlr.com", role: "manager" }
];

// Initial booking requests for demo
export const initialBookingRequests = [
  {
    id: 'REQ_DEMO_001',
    employeeName: 'John Smith',
    cdsid: 'EMP001',
    email: 'john.smith@jlr.com',
    expectedReturnDate: '2024-01-15',
    purpose: 'Engine diagnostic and repair work',
    items: [
      { id: 1, name: 'Impact Wrench Set', quantity: 1, location: 'New Bund' },
      { id: 3, name: 'OBD2 Scanner', quantity: 1, location: 'New Bund' }
    ],
    location: 'New Bund',
    status: 'pending',
    submittedDate: new Date().toISOString(),
    assignments: {}
  },
  {
    id: 'REQ_DEMO_002',
    employeeName: 'Alice Johnson',
    cdsid: 'EMP002',
    email: 'alice.johnson@jlr.com',
    expectedReturnDate: '2024-01-20',
    purpose: 'Safety inspection and maintenance',
    items: [
      { id: 12, name: 'Safety Helmet', quantity: 2, location: 'RDC' },
      { id: 14, name: 'Torque Wrench Set', quantity: 1, location: 'RDC' }
    ],
    location: 'RDC',
    status: 'pending',
    submittedDate: new Date().toISOString(),
    assignments: {}
  },
  {
    id: 'REQ_DEMO_003',
    employeeName: 'Michael Brown',
    cdsid: 'EMP003',
    email: 'michael.brown@jlr.com',
    expectedReturnDate: '2024-01-25',
    purpose: 'Workshop maintenance and repairs',
    items: [
      { id: 6, name: 'Electric Drill', quantity: 2, location: 'New Bund' },
      { id: 8, name: 'Socket Wrench Set', quantity: 1, location: 'New Bund' }
    ],
    location: 'New Bund',
    status: 'pending',
    submittedDate: new Date().toISOString(),
    assignments: {}
  }
];