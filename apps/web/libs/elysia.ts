"use client"
import { treaty } from "@elysiajs/eden"
import type { App } from "../../ws/src/index"

export const elysiaClient = treaty<App>("localhost:3000")
