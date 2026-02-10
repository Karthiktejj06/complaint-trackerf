let complaints = [];
let idCounter = 1;

export const getAllComplaints = (req, res) => {
  res.json(complaints);
};

export const getComplaintById = (req, res) => {
  const id = parseInt(req.params.id);
  const complaint = complaints.find(c => c.id === id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }
  res.json(complaint);
};

export const createComplaint = (req, res) => {
  const { fullName, email, subject, description } = req.body;

  if (!fullName || !email || !subject || !description) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newComplaint = {
    id: idCounter++,
    fullName,
    email,
    subject,
    description,
    status: "pending",
    
  };

  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
};

export const updateComplaintStatus = (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const complaint = complaints.find(c => c.id === id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  if (!["pending", "resolved", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  complaint.status = status;
  res.json(complaint);
};

export const deleteComplaint = (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = complaints.length;
  complaints = complaints.filter(c => c.id !== id);

  if (complaints.length === initialLength) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  res.json({ message: "Complaint deleted successfully" });
};