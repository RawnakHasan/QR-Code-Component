const App = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-300">
      <div className="container lg:w-[22%] md:w-[22%] sm:w-[15%] h-auto bg-white p-4 m-4 rounded-xl space-y-4">
        <div className="qr size-[100%]">
          <img
            className="rounded-md"
            src="/images/image-qr-code.png"
            alt="qr-code"
          />
        </div>
        <div className="description space-y-4">
          <h1 className="font-bold text-xl text-center">
            Improve your front-end skills by building projects
          </h1>
          <p className="text-gray-400 text-[15px] text-center">
            Scan the QR code to visit the Frontend Mentor and take your coding
            skills to the next level
          </p>
        </div>
      </div>
    </div>
  );
};
export default App;
