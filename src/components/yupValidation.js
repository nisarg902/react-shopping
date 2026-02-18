import { useFormik } from "formik";
import * as yup from "yup";

export default function YupValidation() {
  const formik = useFormik({
    initialValues: {
      UserName: "",
      Email: "",
      Age: ""
    },
    validationSchema: yup.object({
      UserName: yup
        .string()
        .required("USER NAME REQUIRED")
        .min(4, "Too short")
        .max(10, "Too long"),
      Email: yup
        .string()
        .required("Email required")
        .email("Invalid email"),
      Age: yup
        .number()
        .required("Age required")
        .typeError("Age must be a number")
    }),
     validateOnChange: true,
  validateOnBlur: true,
    onSubmit: values => {
      // Only alert on submit, no errors displayed on UI
    console.log(JSON.stringify(values));
    }
  });

  return (
    <div className="container-fluid">
      <h2>Register</h2>
     
      <form onSubmit={formik.handleSubmit}>

        <dl>
          <dt>Username</dt>
          <dd>
            <input {...formik.getFieldProps("UserName")} type="text" className="form-control" />
          </dd>
           <dd>{formik.errors.UserName}</dd>
          <dt>Email</dt>
          <dd>
            <input {...formik.getFieldProps("Email")} type="text" className="form-control" />
          </dd>
          <dd>{formik.errors.Email}</dd>

          <dt>Age</dt>
          <dd>
            <input {...formik.getFieldProps("Age")} type="number" className="form-control" />
          </dd>
          <dd className="text-danger">
  {formik.touched.Age && formik.errors.Age}
</dd>
        </dl>

        <button type="submit" className="btn btn-primary mt-2">Register</button>
      </form>
      
    </div>
  );
}
