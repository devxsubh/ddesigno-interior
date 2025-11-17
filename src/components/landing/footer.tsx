"use client";

import React from "react";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-8 px-4 sm:px-6 lg:px-8">
      <div className=" mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">
              <span
                style={{ fontWeight: "900" }}
                className="text-primary font-black"
              >
                D
              </span>
              designo
            </h2>
            <p className="text-sm">
              Crafting comfort and style for your living spaces since 1990.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 sm:mb-0">
            <a
              href="https://www.facebook.com/people/Ddesigno/61566557113555/"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <span className="sr-only">Facebook</span>
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/ddesignodecor"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <span className="sr-only">Instagram</span>
              <Instagram className="h-6 w-6" />
            </a>
          </div>
          <p className="text-sm text-gray-400">
            &copy; 2024 Ddesigno Home Furniture. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
