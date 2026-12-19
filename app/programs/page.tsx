import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Users,
  Briefcase,
  Globe,
  Heart,
  Brain,
  FlashlightIcon,
} from "lucide-react";
import ListStudents from "@/components/listStudents";

export default function ProgramsPage() {
  const programs = [
    {
      icon: FlashlightIcon,
      title: "उड़ान परियोजना",
      description:
        "ग्रामीण क्षेत्रों में अनुसूचित जाति एवं जनजाति की महिलाओं को महिला शिक्षा, बाल शिक्षा, स्वास्थ्य, पोषण और सरकारी योजनाओं के प्रति जागरूक करते हुए। कार्यक्रम में महिला सशक्तिकरण, बालिकाओं की शिक्षा और गरीबी उन्मूलन के महत्व पर जानकारी साझा की गई।",
      highlights: [
        "महिला शिक्षा एवं बालिका शिक्षा को बढ़ावा देना",
        "महिला सशक्तिकरण एवं आत्मनिर्भरता",
        "सरकारी योजनाओं एवं छात्रवृत्ति की जानकारी",
        "गरीबी उन्मूलन एवं सामाजिक जागरूकता",
      ],
      category: "शिक्षा",
    },
    {
      icon: BookOpen,
      title: "उत्कृष्ट शिक्षा",
      description:
        "सभी आयु वर्ग के विद्यार्थियों के लिए व्यापक शिक्षा कार्यक्रम, जिनमें साक्षरता, कौशल विकास और शैक्षणिक छात्रवृत्ति शामिल हैं।",
      highlights: [
        "विद्यालय शिक्षा में सहयोग",
        "व्यावसायिक प्रशिक्षण",
        "छात्रवृत्ति",
        "ऑनलाइन शिक्षा",
      ],
      category: "शिक्षा",
    },
    {
      icon: Users,
      title: "युवा सशक्तिकरण",
      description:
        "युवाओं को व्यावसायिक सफलता के लिए तैयार करने हेतु इंटर्नशिप, मार्गदर्शन और करियर परामर्श कार्यक्रम।",
      highlights: [
        "इंटर्नशिप",
        "मार्गदर्शन",
        "करियर परामर्श",
        "नेतृत्व प्रशिक्षण",
      ],
      category: "युवा",
    },
    {
      icon: Briefcase,
      title: "कौशल विकास",
      description:
        "रोजगार के अवसर बढ़ाने और युवाओं को आत्मनिर्भर बनाने के लिए तकनीकी एवं व्यक्तिगत कौशल का प्रशिक्षण।",
      highlights: [
        "तकनीकी कौशल",
        "व्यक्तिगत कौशल",
        "प्रमाणपत्र",
        "रोजगार में सहायता",
      ],
      category: "कौशल",
    },
    {
      icon: Globe,
      title: "सामुदायिक विकास",
      description:
        "जागरूकता, स्वास्थ्य और सामाजिक विकास पर केंद्रित सामुदायिक सहभागिता एवं जनकल्याण की पहल।",
      highlights: [
        "जागरूकता अभियान",
        "स्वास्थ्य कार्यक्रम",
        "सामाजिक सहायता",
        "सामुदायिक आयोजन",
      ],
      category: "समुदाय",
    },
    {
      icon: Heart,
      title: "महिला सशक्तिकरण",
      description:
        "महिलाओं की शिक्षा, स्वास्थ्य, आत्मनिर्भरता और आर्थिक स्वतंत्रता को बढ़ावा देने के लिए समर्पित कार्यक्रम।",
      highlights: [
        "महिला शिक्षा",
        "स्वास्थ्य जागरूकता",
        "आय सृजन के अवसर",
        "महिला सुरक्षा कार्यक्रम",
      ],
      category: "जनकल्याण",
    },
    {
      icon: Brain,
      title: "बाल विकास",
      description:
        "वंचित समुदायों के बच्चों के कल्याण, शिक्षा, पोषण और सर्वांगीण विकास के लिए विशेष कार्यक्रम।",
      highlights: [
        "बाल शिक्षा",
        "पोषण सहायता",
        "खेल एवं रचनात्मक गतिविधियाँ",
        "मार्गदर्शन",
      ],
      category: "बच्चे",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-primary">
            हमारे कार्यक्रम
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            शिक्षा, युवा विकास और सामुदायिक कल्याण के क्षेत्र में सकारात्मक एवं
            स्थायी बदलाव लाने के उद्देश्य से हमारी विभिन्न पहलें।
          </p>
        </div>
      </section>

      <ListStudents />

      {/* Programs Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all hover:border-primary/50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="secondary">{program.category}</Badge>
                </div>

                <h3 className="text-xl font-semibold mb-2">{program.title}</h3>

                <p className="text-muted-foreground mb-4">
                  {program.description}
                </p>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">
                    प्रमुख कार्यक्षेत्र:
                  </p>
                  <ul className="space-y-1">
                    {program.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Process */}
      <section className="bg-white dark:bg-slate-950 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">
            हमारे कार्यक्रम कैसे कार्य करते हैं?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "आवश्यकता का आकलन",
                description:
                  "हम व्यापक आकलन के माध्यम से समुदाय की आवश्यकताओं और व्यक्तियों की जरूरतों को समझते हैं।",
              },
              {
                step: "02",
                title: "योजना निर्माण",
                description:
                  "विशिष्ट आवश्यकताओं को पूरा करने और अधिकतम सकारात्मक प्रभाव लाने के लिए विशेष योजनाएँ तैयार की जाती हैं।",
              },
              {
                step: "03",
                title: "क्रियान्वयन",
                description:
                  "समर्पित सहयोग और निरंतर निगरानी के साथ कार्यक्रमों को सफलतापूर्वक संचालित किया जाता है।",
              },
              {
                step: "04",
                title: "मूल्यांकन",
                description:
                  "कार्यक्रमों की प्रभावशीलता सुनिश्चित करने और उनमें सुधार लाने के लिए परिणामों एवं प्रतिक्रियाओं का मूल्यांकन किया जाता है।",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              हमारे कार्यक्रमों से जुड़ें
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              चाहे आप हमारे कार्यक्रमों में भाग लेना चाहते हों, स्वयंसेवक बनना
              चाहते हों या अपना योगदान देना चाहते हों, हमारे मिशन से जुड़ने के
              कई अवसर उपलब्ध हैं।
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                कार्यक्रम से जुड़ें
              </a>

              <a
                href="/contact"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                हमारे साथ स्वयंसेवक बनें
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
