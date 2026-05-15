const Footer = () => {
  return (
    <div>
      <footer className=" bg-red-900 text-white p-6 ">
        <div className="container mx-auto text-center">
          <p>&copy; 2026 Minha Empresa. Todos os direitos reservados.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <a href="#" className="hover:text-gray-400">
              Política
            </a>
            <a href="#" className="hover:text-gray-400">
              Contato
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
