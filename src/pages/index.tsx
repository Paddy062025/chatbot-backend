import ChatBot from '@/components/ChatBot';
import Header from '@/components/Header';

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-4">
            Welcome to Agilysis Technical Services
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Ask us anything about our services, pricing, or how we can help your business grow.
          </p>
        </div>
        <ChatBot />
      </div>
    </div>
  );
};

export default Index;
