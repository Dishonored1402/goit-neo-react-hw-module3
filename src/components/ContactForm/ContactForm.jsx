import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import css from "./ContactForm.module.css";

const schema = Yup.object({
  name: Yup.string().min(3).max(50).required("Required"),
  number: Yup.string().min(3).max(50).required("Required"),
});

export default function ContactForm({ onAdd }) {
  const initialValues = { name: "", number: "" };

  const handleSubmit = (values, actions) => {
    onAdd(values);
    actions.resetForm();
  };

  return (
    <div className={css.box}>
      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleSubmit}>
        <Form className={css.form}>
          <label className={css.label}>
            Name
            <Field className={css.input} name="name" type="text" />
            <ErrorMessage className={css.error} name="name" component="span" />
          </label>

          <label className={css.label}>
            Number
            <Field className={css.input} name="number" type="text" />
            <ErrorMessage className={css.error} name="number" component="span" />
          </label>

          <button className={css.btn} type="submit">
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  );
}