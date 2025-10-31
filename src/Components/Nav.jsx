import { FiMenu } from "react-icons/fi";

const Nav = ({setShow}) => {

  function showSideNav(){
    setShow("0%");
  }

  return (
    <div>
      <div className="flex items-center justify-between py-5 px-[100px] max-[450px]:px-[20px] bg-yellow-100">
        <h1 className="text-lg font-medium tracking-widest">MSaqibK</h1>
        <ul className="flex items-center justify-center gap-x-10 max-[768px]:hidden">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">About</li>
            <li className="cursor-pointer">Contact</li>
            <li className="cursor-pointer">Service</li>
            <li className="cursor-pointer">Help</li>
        </ul>
          <FiMenu className="text-2xl min-[768px]:hidden cursor-pointer" onClick={showSideNav} />
      </div>
    </div>
  )
}

export default Nav
