 
import { useFormik } from 'formik';
import './form.css';


 export default function FormikValidation(){

     function verifyuserdetails(userdetails)
     {
           const errors={};
           if(userdetails.UserName===""){
              errors.UserName="user  name required";
           }else if(userdetails.UserName.length<4)
                  {
                    errors.UserName="name too short";
                  }
              else if(userdetails.UserName.length>10)
                {
                errors.UserName="name too long";
              }    
           if(userdetails.Age===""){
            errors.Age="Age required";
           }else if(isNaN(userdetails.Age)){
             errors.Age="AGE must be number";
           }

           if(userdetails.Email==="")
           {
            errors.Email="Emails required";
           }else if(userdetails.Email.indexOf("@")<=2)
           {
            errors.Email="invalid email"
           }

       if (!userdetails.mobile) {
      errors.mobile = "Mobile required";
    } else if (!/^\d{10}$/.test(userdetails.mobile)) {
      errors.mobile = "Invalid number";
    }
           return errors;
     }

   const formik = useFormik({
  initialValues: {
    UserName: '',
    Age: '',
    Email: '',
    mobile:''
  },
  validate: verifyuserdetails,
  onSubmit: values => {
    alert(JSON.stringify(values));
  }
});

    return(
        <div>
        <form onSubmit={formik.handleSubmit}>
            <h3>Register User</h3>
            <dl>
               <dt>User Name</dt>
                <dd><input type="text" name="UserName" onChange={formik.handleChange}
></input></dd>
                <dd className="text-danger">{formik.errors.UserName}</dd>
                <dt>Age</dt>
                <dd><input type="text" name="Age"  onChange={formik.handleChange}
></input></dd>
                <dd className="text-danger">{formik.errors.Age}</dd>
                <dt>Email</dt>
                <dd><input type="text" name="Email"  onChange={formik.handleChange}
></input></dd>
                <dd className="text-danger">{formik.errors.Email}</dd>
                <dt>mobile</dt>
                <input type='text'  name="mobile"
 onChange={formik.handleChange}></input>
                <dd className='text-warning'>{formik.errors.mobile}</dd>
            </dl>
            <button type='submit'>register</button>
        </form>
        
        </div>
    )
 }