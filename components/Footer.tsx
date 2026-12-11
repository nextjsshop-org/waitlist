import React from 'react'

const Footer = () => {
  return (
    <footer className="flex items-center justify-between">
        <p className="text-stone-400 font-normal text-[10px] font-mono">
          © 2025 •
          <a
            href="/"
            target="_blank"
            className="hover:text-gray-800"
          >
            DESIGN INC.
          </a>
        </p>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-[10px] text-stone-500 uppercase hover:text-stone-800 font-mono"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-[10px] text-stone-500 uppercase hover:text-stone-800 font-mono"
          >
            Privacy
          </a>
          <a
            href="https://x.com/AutosendEmail"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-stone-500 uppercase hover:text-stone-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M18.3262 2H21.6998L14.3297 10.4234L23 21.886H16.2112L10.894 14.9341L4.80985 21.886H1.43443L9.31754 12.8761L1 2H7.96101L12.7673 8.35433L18.3262 2ZM17.1422 19.8668H19.0115L6.94529 3.91303H4.93956L17.1422 19.8668Z"
                fill="black"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </a>
        </div>
      </footer>
  )
}

export default Footer
