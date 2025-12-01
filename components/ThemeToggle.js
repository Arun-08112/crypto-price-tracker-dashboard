"use client";

import { useEffect, useState } from "react";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const ThemeSwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(0px)',
    '&.Mui-checked': {
      transform: 'translateX(28px)',
      '& .MuiSwitch-thumb': {
        backgroundColor: '#1E3A8A', 
      },
      '& .MuiSwitch-thumb:before': {
        content: '""',
        width: '100%',
        height: '100%',
        position: 'absolute',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'><path d='M12 3c-.5 0-1 .5-1 1v1a1 1 0 1 0 2 0V4c0-.5-.5-1-1-1zm6.36 2.64a1 1 0 0 0-1.41 0l-.7.7a1 1 0 1 0 1.41 1.41l.7-.7a1 1 0 0 0 0-1.41zM12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7zm7 4h-1a1 1 0 1 0 0 2h1a1 1 0 1 0 0-2zm-7 9c.5 0 1-.5 1-1v-1a1 1 0 1 0-2 0v1c0 .5.5 1 1 1zm-7-9H4a1 1 0 1 0 0 2h1a1 1 0 1 0 0-2zm-.64-6.36- .7 .7a1 1 0 0 0 1.41 1.41l.7-.7a1 1 0 1 0-1.41-1.41z'/></svg>")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      },
    },
  },

  '& .MuiSwitch-thumb': {
    backgroundColor: "#F59E0B", 
    width: 32,
    height: 32,
    '&:before': {
      content: '""',
      width: '100%',
      height: '100%',
      position: 'absolute',
      backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'><path d='M21.75 12a9.75 9.75 0 0 1-11.4 9.62 9.75 9.75 0 1 0 11.4-9.62z'/></svg>")`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
    },
  },

  '& .MuiSwitch-track': {
    borderRadius: 20 / 2,
    backgroundColor: theme.palette.mode === "dark" ? "#64748B" : "#94A3B8",
    opacity: 1,
  },
}));

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = (event) => {
    const isDark = event.target.checked;
    setDark(isDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return <ThemeSwitch checked={dark} onChange={toggleTheme} />;
}
