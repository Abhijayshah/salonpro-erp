import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import User, { UserRole } from '../models/User';
import Salon from '../models/Salon';
import { OAuth2Client } from 'google-auth-library';
import { generateTokens } from '../utils/jwt';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { salonName, ownerName, mobile, email, password, city, country } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });
    if (existingUser) {
      res.status(400).json({ message: 'User with this email or mobile already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name: ownerName,
      email,
      mobile,
      password: hashedPassword,
      role: UserRole.SALON_OWNER
    });

    const newSalon = new Salon({
      name: salonName,
      ownerId: newUser._id,
      email,
      mobile,
      address: {
        city,
        country
      }
    });

    newUser.salonId = newSalon._id as any;

    await newUser.save();
    await newSalon.save();

    const { accessToken, refreshToken } = generateTokens(newUser._id.toString(), newUser.role);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(201).json({
      message: 'Registration successful',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        salonId: newUser.salonId
      },
      accessToken
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ message: 'Account is suspended' });
      return;
    }

    const { accessToken, refreshToken } = generateTokens(user._id.toString(), user.role);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        salonId: user.salonId
      },
      accessToken
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const logout = (req: Request, res: Response): void => {
  res.clearCookie('refreshToken');
  res.status(200).json({ message: 'Logged out successfully' });
};

export const googleLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { idToken } = req.body;
    
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    if (!payload) {
      res.status(400).json({ message: 'Invalid Google token' });
      return;
    }
    
    const { email, name, sub: googleId, picture } = payload;
    
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create new user via Google
      user = new User({
        name,
        email,
        mobile: 'NOT_SET_' + googleId, // Placeholder, should prompt user to complete profile
        role: UserRole.SALON_OWNER,
        googleId,
        avatar: picture,
        isEmailVerified: true
      });
      
      const newSalon = new Salon({
        name: `${name}'s Salon`,
        ownerId: user._id,
        email: email as string,
        mobile: 'NOT_SET_' + googleId,
        address: {
          city: 'Not Set',
          country: 'Not Set'
        }
      });
      
      user.salonId = newSalon._id as any;
      await user.save();
      await newSalon.save();
    } else {
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    }
    
    if (!user.isActive) {
      res.status(403).json({ message: 'Account is suspended' });
      return;
    }

    const { accessToken, refreshToken } = generateTokens(user._id.toString(), user.role);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(200).json({
      message: 'Google Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        salonId: user.salonId,
        avatar: user.avatar
      },
      accessToken
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
