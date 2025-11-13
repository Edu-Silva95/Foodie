export default function Footer() {
  return (
    <footer className="bg-[#2c2a26] p-4 mt-10">
      <div className="container mx-auto text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Foodie. All rights reserved.</p>
      </div>
    </footer>
  );
}
