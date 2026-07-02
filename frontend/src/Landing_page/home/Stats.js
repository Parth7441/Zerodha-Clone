import React from "react";

function Stats() {
  return (
    <div className="container">
      <div className="row p-5">
        <div className="col-6 p-5">
          <div>
            <h1 className="fs-3 mb-5">Trust with confidence</h1>
            <div>
              <h2 className="fs-4"> Customer-first always</h2>

              <p className="text-muted">
                That's why 1.3+ crore customers trust Zerodha with ₹3.5+lakh
                crores worth of equity investments.
              </p>
            </div>

            <div>
              <h2 className="fs-4">No spam or gimmicks</h2>
              <p className="text-muted">
                No gimmicks, spam, "gamification", or annoying push 
                notifications. High quality apps that you use at your pace,
                the way you like.
              </p>
            </div>

            <div>
              <h2 className="fs-4">The Zerodha universe</h2>
              <p className="text-muted" >
                Not just an app, but a whole ecosystem. Our investments in 
                30+ fintech startups offer you tailored services specific to
                your needs.
              </p>
            </div>

            <div>
              <h2 className="fs-4">Do better with money</h2>
              <p className="text-muted">
                With initiatives like Nudge and Kill Switch, we don't just
                facilitate transactions, but actively help you do better with
                your money.
              </p>
            </div>
          </div>
        </div>
        <div className="col-6 p-3">
          <img src="media/ecosystem.png" style={{ width: "90%"}}  />
          <div>
            <a href="" className="mx-5" style={{textDecoration:"none"}}> Explore our products <i class="fa-solid fa-arrow-right-arrow-left"></i> </a>
            <a href="" style={{textDecoration:"none"}}>Try kite demo</a>
          </div>
        </div>
      </div>
    </div>
  );
}
// import React from "react";

// function Stats() {
//   return (
//     <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
//       <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
//         {/* LEFT CONTENT */}
//         <div className="space-y-6">
//           <h1 className="text-3xl font-semibold text-gray-900">
//             Trust with confidence
//           </h1>

//           <div>
//             <h2 className="text-xl font-medium text-gray-900">
//               Customer-first always
//             </h2>
//             <p className="text-gray-600 mt-1">
//               That's why 1.3+ crore customers trust Zerodha with ₹3.5+
//               lakh crores worth of equity investments.
//             </p>
//           </div>

//           <div>
//             <h2 className="text-xl font-medium text-gray-900">
//               No spam or gimmicks
//             </h2>
//             <p className="text-gray-600 mt-1">
//               No gimmicks, spam, "gamification", or annoying push
//               notifications. High quality apps that you use at your pace,
//               the way you like.
//             </p>
//           </div>

//           <div>
//             <h2 className="text-xl font-medium text-gray-900">
//               The Zerodha universe
//             </h2>
//             <p className="text-gray-600 mt-1">
//               Not just an app, but a whole ecosystem. Our investments in
//               30+ fintech startups offer you tailored services specific
//               to your needs.
//             </p>
//           </div>

//           <div>
//             <h2 className="text-xl font-medium text-gray-900">
//               Do better with money
//             </h2>
//             <p className="text-gray-600 mt-1">
//               With initiatives like Nudge and Kill Switch, we don't just
//               facilitate transactions, but actively help you do better
//               with your money.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT IMAGE SECTION */}
//         <div className="flex flex-col items-center">
//           <img
//             src="media/ecosystem.png"
//             alt="Zerodha ecosystem"
//             className="w-full max-w-md object-contain"
//           />

//           <div className="flex items-center gap-6 mt-6">
//             <button className="text-blue-600 font-medium hover:underline">
//               Explore our products →
//             </button>
//             <button className="text-gray-700 font-medium hover:underline">
//               Try Kite
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

export default Stats;
