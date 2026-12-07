async function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t">
      <div className="text-center p-5">
        © {currentYear} تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}

export default Footer;
