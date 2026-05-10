
import { useEffect, useRef, useState } from "react";
import Peer from "peerjs";

function VideoChat() {
  const localVideo = useRef(null);

  const [stream, setStream] = useState(null);

  const [camera, setCamera] = useState(true);

  const [microphone, setMicrophone] = useState(true);
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({
        video: true,
        audio: true,
      })
      .then((currentStream) => {
        setStream(currentStream);

        if (localVideo.current) {
          localVideo.current.srcObject = currentStream;
        }

        new Peer(undefined, {
          host: "localhost",
          port: 4000,
          path: "/peerjs",
        });
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const toggleCamera = () => {
    stream.getVideoTracks()[0].enabled =
      !stream.getVideoTracks()[0].enabled;

    setCamera(!camera);
  };

  const toggleMicrophone = () => {
    stream.getAudioTracks()[0].enabled =
      !stream.getAudioTracks()[0].enabled;

    setMicrophone(!microphone);
  };

  return (
    <section className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-4xl font-bold text-white">
          Appel Vidéo WebRTC
        </h2>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black">
          <video
            ref={localVideo}
            autoPlay
            muted
            playsInline
            className="h-[500px] w-full object-cover"
          />
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={toggleCamera}
            className="rounded-full bg-purple-500 px-6 py-3 font-bold text-white hover:bg-purple-600"
          >
            {camera ? "Caméra ON" : "Caméra OFF"}
          </button>

          <button
            onClick={toggleMicrophone}
            className="rounded-full bg-pink-500 px-6 py-3 font-bold text-white hover:bg-pink-600"
          >
            {microphone ? "Micro ON" : "Micro OFF"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default VideoChat;