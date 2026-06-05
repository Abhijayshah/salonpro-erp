import { Request, Response } from 'express';
import Salon from '../models/Salon';
import Branch from '../models/Branch';
import User, { UserRole } from '../models/User';
import { AuthRequest } from '../middlewares/authMiddleware';
import bcrypt from 'bcryptjs';

// Business Profile Management
export const getSalonProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const salon = await Salon.findById(req.user.salonId).populate('ownerId', 'name email mobile');
    if (!salon) {
      res.status(404).json({ message: 'Salon not found' });
      return;
    }
    res.status(200).json(salon);
  } catch (error) {
    console.error('Error fetching salon profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateSalonProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, mobile, address, settings, whiteLabel } = req.body;
    
    const salon = await Salon.findByIdAndUpdate(
      req.user.salonId, 
      { name, email, mobile, address, settings, whiteLabel }, 
      { new: true }
    );
    
    res.status(200).json({ message: 'Profile updated successfully', salon });
  } catch (error) {
    console.error('Error updating salon profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Branch Management
export const getBranches = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const branches = await Branch.find({ salonId: req.user.salonId }).populate('managerId', 'name email');
    res.status(200).json(branches);
  } catch (error) {
    console.error('Error fetching branches:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createBranch = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const branchData = { ...req.body, salonId: req.user.salonId };
    const branch = new Branch(branchData);
    await branch.save();
    res.status(201).json({ message: 'Branch created successfully', branch });
  } catch (error) {
    console.error('Error creating branch:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Staff Management
export const getStaff = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const staff = await User.find({ 
      salonId: req.user.salonId,
      role: { $in: [UserRole.MANAGER, UserRole.STAFF, UserRole.CUSTOMER] } // Will filter customers out later, just fetching non-owners for now.
    }).select('-password');
    res.status(200).json(staff);
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const addStaff = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, mobile, password, role } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });
    if (existingUser) {
      res.status(400).json({ message: 'User with this email or mobile already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStaff = new User({
      name,
      email,
      mobile,
      password: hashedPassword,
      role: role || UserRole.STAFF,
      salonId: req.user.salonId
    });

    await newStaff.save();
    res.status(201).json({ message: 'Staff added successfully', staff: { id: newStaff._id, name, email, role } });
  } catch (error) {
    console.error('Error adding staff:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
