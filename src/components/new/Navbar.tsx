import { PersonOutlineRounded } from "@mui/icons-material";

const Navbar = () => {
  return (
    <header className="bg-white px-4 py-2 md:py-4 sticky top-0 z-[100] shadow-sm">
      <div className="container flex items-center justify-between">
        <img
          className="h-10 w-auto"
          src="/assets/images/new/Bcare-logo.svg"
          alt="Bcare-logo"
        />

        <div className="flex items-center gap-4 max-lg:order-first">
          <button className="w-10 h-10 rounded-full bg-[var(--color-primary-blue)] flex items-center justify-center text-white shadow-[0_4px_10px_rgba(20,99,148,0.3)] transition-all hover:scale-105 active:scale-95">
            <PersonOutlineRounded sx={{ fontSize: 24 }} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
