"use client"
import * as React from "react"
import Link from "next/link"

interface ProfileHeaderClientProps {
  userName: string;
  userEmail: string;
  userImage: string | null;
  userRole: string;
}

export function ProfileHeaderClient({ 
  userName, 
  userEmail, 
  userImage,
  userRole
}: ProfileHeaderClientProps) {
  return (
    <>
      <div className="flex justify-between gap-25 items-start">
        <button 
          onClick={() => window.history.back()}
          className="inline-flex items-center text-sm font-medium text-primary hover:underline bg-transparent border-none cursor-pointer"
        >
          ← Back
        </button>
      </div>
      
      <h1 className="text-3xl font-bold text-foreground">Profile</h1>

      {/* User Image or Initials */}
      {userImage ? (
        <img
          src={userImage}
          alt="User Image"
          className="size-36 border-4 border-secondary rounded-full object-cover shadow-lg"
        />
      ) : (
        <div className="size-36 bg-secondary text-foreground rounded-full flex items-center justify-center shadow-lg">
          <span className="uppercase text-3xl font-bold">
            {userName?.slice(0, 2)}
          </span>
        </div>
      )}

      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          {userName}
        </h2>
        <p className="text-sm text-muted-foreground">{userEmail}</p>
      </div>
      <div className="space-y-4 pt-4 border-t border-secondary">
        {userRole === "ADMIN" && (
          <Link 
            href="/admin/dashboard" 
            className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium shadow-md px-4 py-2"
          >
            Admin Dashboard
          </Link>
        )}
      </div>
    </>
  );
}