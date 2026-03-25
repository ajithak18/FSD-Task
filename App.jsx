import CaseStudy1 from './components/CaseStudy1'
import CaseStudy2 from './components/CaseStudy2'
import CaseStudy3 from './components/CaseStudy3'
import CaseStudy4 from './components/CaseStudy4'
import Footer from './components/Footer'
import './App.css'


export default function(){
  return (
    <div className="font-sans text-green-800">

    <CaseStudy1 />
    <CaseStudy2 />
    <CaseStudy3 />
    <CaseStudy4 />
    <Footer />
    </div>
  );
}