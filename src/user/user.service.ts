import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {


     userList = [
  {
    id: 1,
    username: "rahim",
    email: "rahim@gmail.com",
    password: "123456",
  },
  {
    id: 2,
    username: "karim",
    email: "karim@gmail.com",
    password: "abcdef",
  },
  {
    id: 3,
    username: "shakil",
    email: "shakil@gmail.com",
    password: "pass123",
  },
  {
    id: 4,
    username: "nusrat",
    email: "nusrat@gmail.com",
    password: "nusrat@123",
  },
  {
    id: 5,
    username: "tanvir",
    email: "tanvir@gmail.com",
    password: "tanvir789",
  }
];




    findOne(identifier : string){
        return this.userList.find(user => user.username === identifier || user.email == identifier)
    }

}
