type OffcanvaProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: 'left' | 'right';
};

export default function Offcanva({ isOpen, onClose, title, children, position = 'left' }: OffcanvaProps) {

  const positionClasses = {
    right: `right-0 top-0 h-full w-80 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`,
    left: `left-0 top-0 h-full w-80 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`,
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Fond sombre (Backdrop) */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panneau latéral */}
      <div className={`fixed bg-white shadow-xl transition-transform duration-300 ease-in-out flex flex-col ${positionClasses[position]}`}>
        
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>
        
      </div>
    </div>
  );
}
