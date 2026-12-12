import {Gender, Provider} from "../../auth/enum";

export interface IUser {
    _id:string;
    userName: string;
    email: string;
    password: string;
    provider: Provider;
    gender: Gender;
    phoneNumber?: string;
    isVerified:boolean;
    isDeleted:boolean;
    profilePicturePath?:string|null;
    twoStepVerification: boolean;
    fcmToken?: string[];

}