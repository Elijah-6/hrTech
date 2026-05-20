import * as React from "react"

const Button = React.forwardRef(({ className, type = "button", ...props }, ref) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-white shadow-sm hover:shadow-md ${className || "bg-gray-900 hover:bg-gray-800"}`}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }
