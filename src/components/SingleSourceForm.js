import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";

export default function SingleSourceForm() {
  const initialValues = {
    UserName: "",
    Email: "",
  };

  const validationSchema = yup.object({
    UserName: yup
      .string()
      .min(4, "Too short")
      .max(10, "Too long")
      .required("Name required"),
    Email: yup.string().email("Invalid email").required("Email required"),
  });

  return (
    <div className="container">
      <h2>Single Source of Truth Example</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => alert(JSON.stringify(values))}
      >
        {(props) => (
          <Form>
            <dl>
              <dt>UserName</dt>
              <dd>
                <Field
                  name="UserName"
                  type="text"
                  className={`form-control ${
                    props.touched.UserName && props.errors.UserName
                      ? "is-invalid"
                      : props.touched.UserName && !props.errors.UserName
                      ? "is-valid"
                      : ""
                  }`}
                />
                <ErrorMessage
                  name="UserName"
                  component="div"
                  className="text-danger"
                />
              </dd>

              <dt>Email</dt>
              <dd>
                <Field
                  name="Email"
                  type="text"
                  className={`form-control ${
                    props.touched.Email && props.errors.Email
                      ? "is-invalid"
                      : props.touched.Email && !props.errors.Email
                      ? "is-valid"
                      : ""
                  }`}
                />
                <ErrorMessage
                  name="Email"
                  component="div"
                  className="text-danger"
                />
              </dd>
            </dl>

            <button
              type="submit"
              className="btn btn-primary mt-2"
              disabled={!props.isValid}
            >
              Register
            </button>

            <hr />

            <h4>Live Data Preview (reads from single source)</h4>
            <p>
              <strong>Username:</strong> {props.values.UserName}
            </p>
            <p>
              <strong>Email:</strong> {props.values.Email}
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}
