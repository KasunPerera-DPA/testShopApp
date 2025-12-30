"use client";

import React, { createContext, useContext, useMemo, ReactNode } from "react";
import useLocalStorage from "@/lib/hooks/useLocalStorage";
import { CartItem, CartContextType } from "@/lib/types";
