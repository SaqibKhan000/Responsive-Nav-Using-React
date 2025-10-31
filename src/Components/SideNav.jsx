const SideNav = ({show, setShow}) => {

    function hideSideNav(){
          setShow("-100%");
    }

  return (
    <div>
        <div
          style={{left: show,}} 
          className="h-full transition-all duration-[.8s] fixed w-[400px] max-[450px]:w-full top-0 z-20 bg-black/30 backdrop-blur-2xl">
        <h1 className="text-right pt-5 cursor-pointer pe-8 text-lg" onClick={hideSideNav}><span className="bg-gray-200/30 p-3 rounded-full">❌</span></h1>
   <ul className="flex items-center flex-col h-full text-white text-lg justify-center gap-y-10">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">About</li>
            <li className="cursor-pointer">Contact</li>
            <li className="cursor-pointer">Service</li>
            <li className="cursor-pointer">Help</li>
        </ul>
        </div>
    </div>
  )
}

export default SideNav
