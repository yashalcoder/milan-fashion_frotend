import { User } from "lucide-react";

const BodyShapes = () => {
  const bodyShapes = [
    {
      name: "Hourglass",
      description: "Balanced proportions with defined waist",
      icon: "dress",
      color: "bg-blue-50",
    iconColor: "text-secondary"
    },
    {
      name: "Pear",
      description: "Wider hips than shoulders",
      icon: "pants",
      color: "bg-blue-50",
      iconColor: "text-secondary"
    },
    {
      name: "Apple",
      description: "Broader shoulders and bust",
      icon: "shirt",
      color: "bg-green-50",
    iconColor: "text-secondary"
    },
    {
      name: "Rectangle",
      description: "Straight and athletic silhouette",
      icon: "square",
      color: "bg-pink-50",
 iconColor: "text-secondary"
    },
    {
      name: "Inverted Triangle",
      description: "Broad shoulders, narrow hips",
      icon: "triangle",
      color: "bg-pink-50",
   iconColor: "text-secondary"
    }
  ];

  const getIcon = (iconName, colorClass) => {
    switch(iconName) {
      case "dress":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={colorClass} strokeWidth="1.5">
            <path d="M12 2L8 6v3h8V6l-4-4zM8 9v13h8V9H8z"/>
          </svg>
        );
      case "pants":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={colorClass} strokeWidth="1.5">
            <path d="M8 3h8v18l-4-2-4 2V3z"/>
            <path d="M12 3v18"/>
          </svg>
        );
      case "shirt":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={colorClass} strokeWidth="1.5">
            <path d="M7 6h10v12H7V6z"/>
            <path d="M7 6L4 9v3h3M17 6l3 3v3h-3"/>
          </svg>
        );
      case "square":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={colorClass} strokeWidth="1.5">
            <rect x="6" y="6" width="12" height="12" rx="1"/>
          </svg>
        );
      case "triangle":
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={colorClass} strokeWidth="1.5">
            <path d="M12 4l8 14H4l8-14z"/>
          </svg>
        );
      default:
        return <User size={48} strokeWidth={1.5} className={colorClass} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
     

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-gray-900 mb-4">Body Shape</h2>
          <p className="text-gray-600 text-lg">Discover styles perfectly tailored to your unique silhouette</p>
        </div>

        {/* Body Shapes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {bodyShapes.map((shape, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer group"
            >
              {/* Icon Circle */}
              <div className={`w-24 h-24 mx-auto mb-6 rounded-full text-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                {getIcon(shape.icon, shape.iconColor)}
              </div>

              {/* Shape Name */}
              <h3 className="text-xl font-serif text-gray-900 mb-3">{shape.name}</h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">{shape.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-black hover:bg-gray-800 text-white px-12 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:shadow-lg">
            Take Body Shape Quiz
          </button>
        </div>
      </main>
    </div>
  );
};

export default BodyShapes;