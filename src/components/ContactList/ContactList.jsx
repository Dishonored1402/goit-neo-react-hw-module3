
import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList({ contacts, onDelete }) {
  return (
    <ul className={css.list}>
      {contacts.map((c) => (
        <li className={css.item} key={c.id}>
          <Contact id={c.id} name={c.name} number={c.number} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
