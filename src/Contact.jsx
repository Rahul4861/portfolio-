import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container mt-5">

        <h2 className="text-center mb-4 fw-bold">Contact Me</h2>

        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="contact-box p-4 shadow">

              <form>
                <div className="mb-3">
                  <label className="form-label fw-bold">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter your name" 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Email</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Enter your email" 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Message</label>
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <button className="btn btn-primary w-100">
                  Send Message
                </button>

              </form>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
