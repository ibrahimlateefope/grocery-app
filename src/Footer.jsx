export const Footer = ({ items }) => {
  return (
    <footer className="bg-blue-600 p-2.5 text-white font-bold text-center">
      <p>{items.length === 1 ? "1 item" : `${items.length} items`}</p>
    </footer>
  );
};
