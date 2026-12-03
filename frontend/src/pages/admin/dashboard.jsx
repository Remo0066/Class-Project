import { useEffect } from "react";
import Api from "../../components/api";

function Admindashboard() {
    const[userdata,setUserdata]=useState("");
    useEffect(()=>{
        const getdata=async()=>{
            try{
                const response=await Api.get("/api/user/getUser")
                if(response.dataa.succcess==true){
                    setUserdata(response.data.data)
                }else{
                    console.log(response.data.message)
                }
            }
            catch(error){
                console.log(error.response.data)
            }
        }
    },[])
    return (   <div className="bg-maber-200 hscreen w-full">
            <h1>AdminDashboard</h1>
            <table>
                <thead>
                    <th>S.Noa</th>
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age</th>
                </thead>
                <tbody>
                    {userdata.map((user, index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.username}</td>
                            <td>{}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div> );
}

export default Admindashboard;