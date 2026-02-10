import { useUserApp } from "../zustand";

function Contact() {
  const usersData = useUserApp((state) => state.usersData);
  return <div className="px-10">Contact</div>;
}

export default Contact;
