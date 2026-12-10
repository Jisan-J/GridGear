'use client';
import Link from 'next/link'
import { Button } from './ui/button'
import { FiGrid } from 'react-icons/fi';
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter, } from "next/navigation";

export  function Navbar() {

   const { data: session, isPending } = useSession();
     const router = useRouter();
   const handleLogout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return <header className="topbar">
    <div className="shell nav-inner">
       <a href="/" className="brand">
    <span className="brand-mark">
      <FiGrid size={23} className="shrink-0" aria-hidden="true"/>
      </span>
      <span>Gear<span>Grid</span>
      </span>
      </a>
      <nav className="static-nav flex-1 *:px-4" aria-label="Main navigation">
        <Link className='hover:' href="/" >Home</Link>
        <Link href="/equipment/" >All Equipment</Link>
        <div className="static-nav-group *:mx-2">

          {session?.user? <>
            <Link href="/dashboards/" ><Button>Dashboards</Button> </Link>
            <Button onClick={handleLogout}>Sign Out</Button>
          </>:
          <>
          <Link href="/login/" ><Button>Sign in</Button> </Link>
          <Link href="/register/"><Button>Sign Up</Button></Link>
          </>}
        </div>
      </nav>
    </div>
  </header>
}
