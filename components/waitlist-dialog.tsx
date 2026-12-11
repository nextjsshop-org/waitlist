"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Check, Copy, ExternalLink } from "lucide-react"
import Image from "next/image"


export function WaitlistDialog() {
  const [open, setOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [waitlistPosition] = useState(183) // Mock position number
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    description: "",
    usage: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Waitlist submission:", formData)
    setIsSuccess(true)
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) {
      setIsSuccess(false)
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        description: "",
        usage: "",
      })
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <div className="flex items-center justify-center flex-grow">
          <div className="flex flex-col items-center gap-6">
            <Image
              alt="Join the waitlist"
              width={120}
              height={120}
             src="/message.png"
              className="object-contain"
            />
            <Button
              type="button"
              className="uppercase font-mono cursor-pointer flex items-center font-semibold border transition-all ease-in duration-75 whitespace-nowrap text-center select-none disabled:shadow-none disabled:opacity-50 disabled:cursor-not-allowed gap-x-1 active:shadow-none text-sm leading-5 rounded-xl py-1.5 h-8 px-4 text-white bg-orange-500 border border-orange-600 hover:bg-orange-600"
            >
              Join the waitlist
            </Button>
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="p-0 border-none rounded-2xl bg-transparent w-96 max-h-[90vh]  shadow-xl overflow-auto">
        <div className="bg-white rounded-2xl shadow-xl relative ">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-2 top-2 cursor-pointer justify-center shrink-0 flex items-center font-semibold border transition-all ease-in duration-75 whitespace-nowrap text-center select-none disabled:shadow-none disabled:opacity-50 disabled:cursor-not-allowed gap-x-1 active:shadow-none text-sm leading-5 rounded-xl py-1.5 h-8 w-8 text-stone-800 bg-white border-transparent hover:border-stone-200 disabled:opacity-50 disabled:hover:border-transparent z-10"
          >
            <X size={20} />
          </button>

          {!isSuccess ? (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col items-center p-6 gap-6 bg-stone-50 border border-stone-200 rounded-t-2xl rounded-b-2xl">
                <Image
                  alt="Join the waitlist"
                  width={80}
                  height={80}
                  src="/message.png"
                  className="object-contain"
                />
                <div className="flex flex-col items-center gap-2">
                  <p className="text-stone-800 font-normal text-2xl text-center">Join the waitlist!</p>
                  <p className="text-stone-500 dark:text-stone-600 font-normal text-sm">
                    {"We can't wait to show you what we're building."}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 px-6 pb-6 pt-10 -mt-5">
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col gap-1 group">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="firstName" className="text-sm font-medium text-stone-800">
                        First Name
                      </Label>
                    </div>
                    <div className="relative">
                      <Input
                        id="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                        className="w-full px-2 py-1.5 outline-none text-sm rounded-lg border max-h-8 transition-all duration-100 border-gray-200 bg-white text-gray-900 hover:border-gray-300 focus-within:border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 group">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="lastName" className="text-sm font-medium text-stone-800">
                        Last Name
                      </Label>
                    </div>
                    <div className="relative">
                      <Input
                        id="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                        className="w-full px-2 py-1.5 outline-none text-sm rounded-lg border max-h-8 transition-all duration-100 border-gray-200 bg-white text-gray-900 hover:border-gray-300 focus-within:border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full">
                  <div className="flex flex-col gap-1 group">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="email" className="text-sm font-medium text-stone-800">
                        Email<span className="text-red-500">&nbsp;*</span>
                      </Label>
                    </div>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                        className="w-full px-2 py-1.5 outline-none text-sm rounded-lg border max-h-8 transition-all duration-100 border-gray-200 bg-white text-gray-900 hover:border-gray-300 focus-within:border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-medium text-stone-800">What describes you the best?</Label>
                    </div>
                    <Select
                      value={formData.description}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, description: value }))}
                    >
                      <SelectTrigger className="w-full py-1 outline-none text-sm rounded-lg border transition-all duration-100 group bg-white border-gray-200 hover:border-gray-300 focus-within:border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="developer">Developer</SelectItem>
                        <SelectItem value="designer">Designer</SelectItem>
                        <SelectItem value="product-manager">Product Manager</SelectItem>
                        <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="w-full">
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-medium text-stone-800">How will you use our product?</Label>
                    </div>
                    <Select
                      value={formData.usage}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, usage: value }))}
                    >
                      <SelectTrigger className="w-full py-1 outline-none text-sm rounded-lg border transition-all duration-100 group bg-white border-gray-200 hover:border-gray-300 focus-within:border-gray-300">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal projects</SelectItem>
                        <SelectItem value="work">Work projects</SelectItem>
                        <SelectItem value="business">Business/Commercial</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="research">Research</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button
              variant="fancy"
                type="submit"
                className="text-white uppercase px-4 py-3 w-full h-11 font-semibold text-sm bg-orange-500 cursor-pointer hover:bg-orange-600 rounded-none rounded-b-2xl"
              >
                Submit
              </Button>
            </form>
          ) : (
            <>
              <div className="flex flex-col items-center p-6 gap-6 bg-stone-50 border border-stone-200 rounded-2xl">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-stone-800 font-normal text-2xl">You&apos;re on the waitlist!</p>
                  <p className="text-stone-800 font-normal text-sm">We can&apos;t wait to show you what we&apos;re building.</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 pt-12 -mt-6 ">
                <div className="p-6 flex flex-col items-center gap-10">
                  <div className="flex flex-col gap-2">
                    <p className="text-stone-800 font-normal text-xs text-center font-mono">You&apos;re on the list at</p>
                    <p className="text-stone-800 font-normal text-4xl font-mono text-center font-extralight">
                      #{waitlistPosition}
                    </p>
                  </div>
                  <p className="text-stone-400 font-normal text-xs font-mono text-center text-balance">
                    Share Autosend with a friend who ships products fast. They might thank you later!
                  </p>
                </div>

                <div className="grid grid-cols-2 w-full">
                  <a
                    href="https://x.com/AutosendEmail"  
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-orange-50 rounded-bl-2xl flex items-center justify-center gap-3 px-4 py-3 cursor-pointer border-r border-stone-200 hover:bg-orange-100 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-stone-800" />
                    <p className="text-stone-800 font-semibold text-sm uppercase font-mono">Follow us on X</p>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="bg-orange-50 rounded-br-2xl text-orange-500 flex items-center justify-center gap-3 px-4 py-3 cursor-pointer hover:bg-orange-100 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <p className="text-orange-500 font-semibold text-sm uppercase font-mono">Copy link</p>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
