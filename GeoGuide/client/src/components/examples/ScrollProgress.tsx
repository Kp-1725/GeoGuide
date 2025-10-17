import ScrollProgress from '../ScrollProgress';

export default function ScrollProgressExample() {
  return (
    <div className="relative h-[200vh] bg-gradient-to-b from-black to-blue-900">
      <ScrollProgress />
      <div className="h-screen flex items-center justify-center">
        <p className="text-white text-2xl">Scroll down to see progress</p>
      </div>
      <div className="h-screen flex items-center justify-center">
        <p className="text-white text-2xl">Keep scrolling!</p>
      </div>
    </div>
  );
}
