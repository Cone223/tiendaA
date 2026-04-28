import { Clock, Instagram, MapPin, Phone } from "lucide-react";

interface ContactItemData {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const data: ContactItemData[] = [
  {
    title: "Visitanos",
    subtitle: "La Plata, Buenos Aires, Argentina",
    icon: (
      <MapPin className="h-6 w-6 text-gray-600 group-hover:text-darkRed transition-colors" />
    ),
  },
  {
    title: "WhatsApp",
    subtitle: "+54 9 221 XXX-XXXX",
    icon: (
      <Phone className="h-6 w-6 text-gray-600 group-hover:text-darkRed transition-colors" />
    ),
  },
  {
    title: "Horario",
    subtitle: "Lun - Sáb: 10:00 - 19:00",
    icon: (
      <Clock className="h-6 w-6 text-gray-600 group-hover:text-darkRed transition-colors" />
    ),
  },
  {
    title: "Instagram",
    subtitle: "@jym.importados.bazar",
    icon: (
      <Instagram className="h-6 w-6 text-gray-600 group-hover:text-darkRed transition-colors" />
    ),
  },
];

const FooterTop = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b py-8">
      {data.map((item, index) => (
        <ContactItem
          key={index}
          icon={item.icon}
          title={item.title}
          content={item.subtitle}
        />
      ))}
    </div>
  );
};

interface ContactItemProps {
  icon: React.ReactNode;
  title: string;
  content: string;
}

const ContactItem = ({ icon, title, content }: ContactItemProps) => {
  return (
    <div className="flex items-center gap-3 group hover:bg-gray-50 p-4 transition-colors rounded-lg">
      {icon}
      <div>
        <h3 className="font-semibold text-gray-900 group-hover:text-darkRed transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mt-1 group-hover:text-gray-900 transition-colors">
          {content}
        </p>
      </div>
    </div>
  );
};

export default FooterTop;
