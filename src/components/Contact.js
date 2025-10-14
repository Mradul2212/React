const Contact = () => {
  return (
    <div className="text-center m-16">
      <h1 className="font-bold text-3xl">Contact Us</h1>
      <form>
        <div className="m-6">
          <input
            type="text"
            placeholder="Enter your name"
            className="border-2 rounded-lg p-2"
          ></input>
        </div>
        <div className="m-6">
          <input
            type="text"
            placeholder="Enter your message"
            className="border-2 rounded-lg p-2"
          ></input>
        </div>
        <div className="m-6">
          <button className="border-1 rounded-lg bg-gray-100 p-2 cursor-pointer">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
