import { Field, ErrorMessage, Formik, Form } from "formik";
import * as yup from "yup";
import { min } from "yup";



export default function YupComponents(){


    return(
        <div className="container">
         <Formik
        initialValues={{
          UserName: "",
          Email: "",
          Age: "",
          City: ""
        }}
            validationSchema={yup.object({
                    UserName: yup
                            .string()
                            .min(4, "Too short")
            .max(10, "Too long")
            .required("Name required"),
                Email: yup
            .string()
            .email("Invalid email")
            .required("Email required"),

          Age: yup
            .number()
            .typeError("Age must be a number")
            .required("Age required"),

          City: yup
            .string()
            .required("City required")
            })}
             onSubmit={
                    values=>{
                        alert(JSON.stringify(values))
                    }
                }
           >
            {
  props => 
  (
      <Form>
       {
                    <div>
                      <h3>Register user</h3>
                      <dl> 
                        <dt>UserName</dt>
                        <dd><Field name="UserName"
                          className={`form-control
                             ${
                                props.touched.UserName&&  props.errors.UserName
                                ? "is-invalid"
                                : props.touched.UserName && !props.errors.UserName
                                ? "is-valid"
                                  : ""
                             }
                            `}
                        
                        type="text"></Field></dd>
                        <dd className="text-danger">
                            <ErrorMessage name="UserName" component="div" ></ErrorMessage>
                        </dd>
                        <dt>Email</dt>
                        <dd><Field name="Email" type="text"
                        className={`form-control
                            ${
                                props.touched.Email&& props.errors.Email
                                 ? "is-invalid"
                                 : props.touched.Email&& !props.errors.Email
        ? "is-valid"
        : ""
                            }
                            `}
                        
                        ></Field></dd>
                        <dd className="text-danger">
                            <ErrorMessage name="Email"></ErrorMessage>
                        </dd>
                        <dt>Age</dt> 
                        <dd><Field name="Age" type="text"></Field></dd>
                        <dd className="text-danger">
                            <ErrorMessage name="Age"></ErrorMessage>
                        </dd>
                        <dt>city</dt>
                        <dd>
                            <Field as="select" name="City"
  className={`form-control
    ${
      props.touched.City && props.errors.City
        ? "is-invalid"
        : props.touched.City && !props.errors.City
        ? "is-valid"
        : ""
    }`}
>
  <option value="">Select City</option>
  <option value="Delhi">Delhi</option>
  <option value="Hyderabad">Hyderabad</option>
  <option value="Agra">Agra</option>
</Field>
                        </dd>

                      </dl>
                      <button disabled={!props.isValid} className="btn btn-primary">Register</button>
                    </div>

                 }
      </Form>
    )
  }

               
            </Formik>
        </div>
    );
}