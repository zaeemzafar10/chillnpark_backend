import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';
import { Request , Response , NextFunction } from 'express';
import  userModel  from '../models/user';

export interface ApiResponseType<T> {
    data: T;
    status: boolean;
    message: string;
    total?: number;
}

export const ApiResponse = <T>(data : T , status = true , message = "" , total = 0) : ApiResponseType<T> => ({
    data, status,message,total
})

interface Verify{
  length : number;
  onlyCaps : boolean;
  onlyNumbers : boolean;
}

export const generateString = (verify : Verify) => {
  let length = verify.length ? verify?.length : 8;
  let charset : string  = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let retVal = "";
  if (verify?.onlyCaps) {
    charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  }
  if (verify?.onlyNumbers) {
    charset = "1234567890";
  }
  for (let i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
};

interface Payload {
  _id: string;
  email: string;
  role: string;
}

export const generateToken = (
  user: Payload): string => {
  const JWT_SECRET = process.env.JWT_SECRET as string;
  const JWT_EXPIRATION = process.env.JWT_EXPIRATION as string;

  if (!JWT_SECRET || !JWT_EXPIRATION) {
    throw new Error('JWT_SECRET or JWT_EXPIRATION not set in environment');
  }

return jwt.sign(
    user ,
    JWT_SECRET,
    { expiresIn: '1d'}
  );

  
};


interface AuthenticatedRequest extends Request {
  token?: string;
  user?: Payload;
}

export const validateToken = (req:AuthenticatedRequest, res:Response, next:NextFunction) => {
  const bearerHeader = req.headers["authorization"];
  if (typeof bearerHeader !== "undefined") {
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];
    req.token  = bearerToken; 
    next();
  } else {
    res.json(ApiResponse({},false, "Invalid Token"));
  }
};

export const verifyUserToken =   (req:AuthenticatedRequest, res:Response, next:NextFunction) => {
    const JWT_SECRET = process.env.JWT_SECRET as string;
    const Token = req.token  as string;
  
  jwt.verify(Token,JWT_SECRET, async(err, authData) => {
    if (err) {
      res.status(401).json({ message : "Token is Invalid"})
    } else {
      if (authData && typeof authData === 'object' && '_id' in authData && 'email' in authData && 'role' in authData) {
        const user  = authData as Payload;
        console.log("User" , user);
        const checkUser = await userModel.findOne({ role: user.role });
        if (checkUser && checkUser.role === "user") {
          req.user = user;
          next();
        } else {
          res.json({ message: "you are not User" });
        }
      } else {
        res.json({ message: "Token payload is invalid" });
      }
    }
  });
};


export const verifyAdminToken =   (req:AuthenticatedRequest, res:Response, next:NextFunction) => {
    const JWT_SECRET = process.env.JWT_SECRET as string;
    const Token = req.token  as string;
    

  jwt.verify(Token,JWT_SECRET, async(err, authData) => {
    if (err) {
      res.status(401).json({ message : "Token is Invalid"})
    } else {
      if (authData && typeof authData === 'object' && '_id' in authData && 'email' in authData && 'role' in authData) {
        const user = authData as Payload;
        const checkUser = await userModel.findOne({ role: user.role });
        // console.log("checkUser=====>",checkUser);
        
        if (checkUser && checkUser.role === "admin") {
          req.user = user;
          next();
        } else {
          res.json({ message: "you are not Admin" });
        }
      } else {
        res.json({ message: "Token payload is invalid" });
      }
    }
  });
};