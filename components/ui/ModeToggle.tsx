"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useHotkeys } from "react-hotkeys-hook"

export function ModeToggle() {
  const { setTheme, theme } = useTheme()

  useHotkeys(["t"], () => {
    setTheme(theme === "light" ? "dark" : "light")
  })

  const handleBugReport = () => {
    window.location.href = "mailto:hashem_19@yahoo.com?subject=Bug Report&body=Please describe the issue you encountered:"
  }

  return (
    <div className="flex items-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="h-9 shrink-0">
            <SunIcon className="w-h-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="w-h-4 absolute h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setTheme("light")}>
            Light
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("dark")}>
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme("system")}>
            System
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="outline" size="icon" className="h-9 shrink-0 ml-2 px-20" onClick={handleBugReport}>
        Submit&nbsp;Bug&nbsp;Report
      </Button>
    </div>
  )
}



