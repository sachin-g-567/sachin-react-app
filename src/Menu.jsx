import { useEffect, useRef, useState } from "react";

function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={menuRef}>
      <button onClick={() => setOpen((prev) => !prev)}>Account</button>
      {open && (
        <div className="dropdown">
          <p>Profile</p>
          <p>Logout</p>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;