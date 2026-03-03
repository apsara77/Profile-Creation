function Contact() {
  return (
    <section className="contact" id="contact">
      <h1>Contact</h1>
      <div className="underline"></div>

      <form>
        <input placeholder="Name" /><br /><br />
        <input placeholder="Email" /><br /><br />
        <input placeholder="Number" /><br /><br />
        <textarea placeholder="Message"></textarea><br /><br />
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default Contact;