import css from "./Contact.module.css";

export default function Contact({ id, name, number, onDelete }) {
  return (
    <div className={css.card}>
      <div className={css.left}>
        <p className={css.name}>👤 {name}</p>
        <p className={css.number}>📞 {number}</p>
      </div>

      <button className={css.btn} type="button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
}