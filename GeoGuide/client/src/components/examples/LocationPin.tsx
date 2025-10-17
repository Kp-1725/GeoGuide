import LocationPin from '../LocationPin';

export default function LocationPinExample() {
  return (
    <div className="p-16 bg-gray-100 dark:bg-gray-900 flex gap-8 items-center justify-center">
      <div className="text-center">
        <LocationPin category="dining" onClick={() => console.log('Dining clicked')} />
        <p className="mt-2 text-sm text-muted-foreground">Dining</p>
      </div>
      <div className="text-center">
        <LocationPin category="attractions" onClick={() => console.log('Attractions clicked')} delay={0.1} />
        <p className="mt-2 text-sm text-muted-foreground">Attractions</p>
      </div>
      <div className="text-center">
        <LocationPin category="experiences" onClick={() => console.log('Experiences clicked')} delay={0.2} />
        <p className="mt-2 text-sm text-muted-foreground">Experiences</p>
      </div>
    </div>
  );
}
