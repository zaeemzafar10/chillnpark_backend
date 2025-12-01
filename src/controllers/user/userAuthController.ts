import express,{Request , Response} from 'express';
import { 
    created , 
    findUser , 
    getAllUsers , 
    updateUser,
    deleteUser
} from '../../services/user';
import { createdDevice , updateDevice , findDevice} from '../../services/device'
import { generateToken , ApiResponse , generateString } from '../../helper'
import { findReset , createReset } from '../../services/reset'
import { generateEmail } from '../../helper/email'

const createUser = async (req : Request, res : Response) : Promise<void>  => {
    let { name, email, password, phoneNo } = req.body;
    try{
        email = email.toLowerCase().trim();
        const data = { 
            name, 
            email,
            password, 
            phoneNo ,
            role : "user",
            status: "active",
        };
        const user = await findUser({email});
        
        if(user && user?.length > 0){
            res.status(400).json({message: 'User already exists'})
            return;
        }
        const newUser = await created(data)
        res.status(201).json({message: 'User created Successfully', data : newUser});

    }catch(err){
        console.log("err" , err);
        
        res.status(500).json({message: err});
    }
}

const loginUser = async (req : Request, res : Response) : Promise<void>  => {
    const { email, password , deviceType , deviceToken } = req.body;
    console.log("body" , req.body);
    
    try{

        const user = await findUser({email: email?.toLowerCase().trim()});

          if(user && user?.length === 0){
            res.status(400).json({message: 'User not found'})
            return;
        }

    if (user && user[0]?.status !== "active") {
        res.status(400).json({ message: 'User is blocked by admin' });
        return;
        }
        
      
        const isAuthenticated = user[0].authenticate(password);

        if(!isAuthenticated){
            res.status(400).json({message: 'Invalid credentials'})
            return;
        }

        let userData = {
            _id: user[0]._id.toString(),
            email: user[0].email,
            role: user[0].role,
        }

        let token = generateToken(userData);

       const checked = await findDevice({ user: user[0]._id });

        if(!checked){
           let newdev=  await createdDevice({ 
                deviceToken : deviceToken , 
                user : user[0]._id , 
                deviceType : deviceType 
            })  
            
            await updateUser(
                {_id : user[0]._id}, 
                { $push: { devices: newdev._id } }, 
                { new: true }
            );
        }
        else{
         let newdev1 =    await updateDevice(
            { user : user[0]._id }, 
            { deviceToken : deviceToken , user : user[0]._id , deviceType : deviceType }, 
            { upsert : true , new : true}
                );
         if (newdev1 && newdev1._id) {
             // Use $addToSet to avoid duplicate device IDs
             await updateUser(
                {_id : user[0]._id}, 
                { $addToSet: { devices: newdev1._id } }, 
                { new: true }
            );
         } else {
             console.warn('Failed to upsert device for user', user[0]._id);
         }
        
        }

        

        res.status(200).json({
            message: 'Login successful',
            data: { user: user[0] , token },
        });
    }catch(err){
        console.log("err" , err);
        
        res.status(500).json({message: err});
    }
}

interface AuthRequest extends Request {
    user? : object | string;
}

interface user {
    _id: string;
    email: string;
    role: string;
}



const userProfiles  = async (req : AuthRequest , res : Response ) : Promise<void> => {
    const { _id } = req.user as user;
    try{
        const userProfile = await findUser({id : _id });
        if(userProfile && userProfile?.length === 0){
            res.status(400).json({message: 'User not found'})
            return;
        }
        const [ userP ] = userProfile
        const { hashed_password, salt, ...safeUserProfile } = userP.toObject()

        res.status(200).json(ApiResponse(safeUserProfile, true, 'User profile fetched successfully'));
    }catch(error){
        res.status(500).json(ApiResponse({}, false, 'User not found'));
    }
}

interface updateObjs {
    name : string , 
    phoneNo : string , 
    DOB : string , 
    image : string
}

const editProfile = async (req : AuthRequest , res : Response) : Promise<void> => {
      const { _id } = req.user as user;
    const {name , phoneNo , DOB } = req.body
    try{
        const updateObj: Partial<updateObjs> = {};

        if(name) updateObj.name = name
        if(phoneNo)  updateObj.phoneNo = phoneNo
        if(DOB)  updateObj.DOB = DOB
        if(req.file) updateObj.image = req.file.path.replace(/\\/g, "/")

        const updatedUser =  await updateUser({_id :_id} , updateObj , {new : true})
        res.status(200).json(ApiResponse(updatedUser, true, 'User profile updated successfully'));
    }catch(error){
        res.status(500).json(ApiResponse({}, false, 'User not updated'));
    }
}

const changePassword = async(req : AuthRequest , res : Response) : Promise<void> => {
    const { _id } = req.user as user
    const { currentPassword , password } = req.body
try{
  const userProfile = await findUser({id : _id });
        const [ userP ] = userProfile

            const isMatch = userP.authenticate(currentPassword);
            if (!isMatch) {
            res.status(400).json(ApiResponse({}, false, 'Current password is incorrect'));
            return;
            }

            const isSame = userP.authenticate(password);
            if (isSame && isMatch) {
            res.status(400).json(ApiResponse({}, false, 'Current password and New Password is same'));
            return;
            }

            userP.hashed_password = userP.encryptPassword(password);

        const updatedUser = await userP.save(); 
         res.status(200).json(ApiResponse(updatedUser, true, 'password updated successfully'));
}catch(error){
         res.status(500).json(ApiResponse({}, false, 'password not updated'));
}
    
}

const forgetPassword = async (req : Request , res : Response) : Promise<void> => {
    const { email} = req.body
try{
    let checkedUser = await findUser({email})

    if(checkedUser.length === 0) res.status(404).json(ApiResponse({}, false, 'user does not exists'));
    const vdata = {
        length : 4,
        onlyCaps : false,
        onlyNumbers : true
    }
      let verificationCode = generateString(vdata);

      let codes = {
        email ,
        code : verificationCode
      }
      await createReset(codes)
    const html = `
                <div>
                  <p>
                    You are receiving this because you (or someone else) have requested the reset of the
                    password for your account.
                  </p>
                  <p>Your verification status is ${verificationCode}</p>
                  <p>
                    <strong>
                      If you did not request this, please ignore this email and your password will remain
                      unchanged.
                    </strong>
                  </p>
                </div>
    `;
    await generateEmail(email, "Pet-warehouse App - Password Reset", html);
     res.status(200).json(ApiResponse({}, true, 'OTP send on email'));
}catch(error){
    console.log("33333333",error);
    
 res.status(500).json(ApiResponse({}, false, 'OTP not found'));
}
}

const verifyCode = async(req : Request , res : Response): Promise<void> => {
    const { code, email  } = req.body
    try{
    let codes = {
        email ,
        code 
      }
    const isValidCode = await findReset(codes);
    
    if (isValidCode) res.status(200).json(ApiResponse({}, true, 'Verification Code Verified'))
    else res.status(400).json(ApiResponse({}, false, 'Invalid Verification Code'))

    }catch(error){
        res.status(500).json(ApiResponse({}, false, 'Invalid Code')) 
    }       
}

const resetPassword = async(req : Request , res : Response) : Promise<void> => {
    const { password , email } = req.body
try{
  const userProfile = await findUser({email });
        const [ userP ] = userProfile
        userP.hashed_password = userP.encryptPassword(password);
        const updatedUser = await userP.save(); 
         res.status(200).json(ApiResponse(updatedUser, true, 'password updated successfully'));
}catch(error){
         res.status(500).json(ApiResponse({}, false, 'password not updated'));
}
    
}

const getUsers = async (req : Request, res : Response) => {
try{
    // const users = await getAllUsers()
    // res.status(200).json({
    //     total : users.length,
    //     data: users,
    // });
}
catch(err){
    res.status(500).json({message: 'Users not found'});
}
}

const updatedUser = async (req : Request, res : Response) => {
    const {id} = req.params
    const {name , DOB} = req.body
    try{
      
       let updateUserDetails =  await updateUser(
            {_id :  id}, 
            {$set :{name , DOB}} , 
            {new : true}
        )
        
        
        res.status(200).json({
            data: updateUserDetails,
        });
    }catch(err){
        console.log("eee" , err);
        
        res.status(500).json({message: 'User not updated'});
    }
}

const DeletedUser = async (req : Request, res : Response): Promise<void> => {
    const {id} = req.params
    try{
        const user = await findUser({id});
            
        if(user.length === 0){
            res.status(400).json({message: 'User not found'})
            return;
        }

        let deleteUserS = await deleteUser({_id : id})
        res.status(200).json({
            message : 'User deleted',
            data: deleteUserS,

        });
    }catch(err){
        res.status(500).json({message: 'User not deleted'});
    }
}


export {
    createUser,
    loginUser,
    userProfiles,
    editProfile,
    changePassword,
    forgetPassword,
    verifyCode,
    resetPassword,
    getUsers,
    updatedUser,
    DeletedUser
}
