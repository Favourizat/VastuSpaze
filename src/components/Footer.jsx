import FacebookCircleLineIcon from "remixicon-react/FacebookCircleLineIcon";
import TwitterFillIcon from "remixicon-react/TwitterFillIcon";
import InstagramFillIcon from "remixicon-react/InstagramFillIcon";

const Footer = () => {
    return (
        <footer className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t-2 py-4">
                <div className="flex space-x-6 mb-2">
                    <a href="https:/www.facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrar"
                    aria-label="Visit our Facebook page">
                        <FacebookCircleLineIcon />
                    </a>


                    <a href="https:/www.twitter.com" 
                    target="_blank" rel="noopener noreferrar"
                    aria-label="Visit our Twitter page">
                        <TwitterFillIcon />
                    </a>

                    <a href="https:/www.Instagram.com" 
                    target="_blank" rel="noopener noreferrar"
                    aria-label="Visit our Instagram page">
                        <InstagramFillIcon />
                    </a>
                </div>
                
                <p className="text-sm">
                    &copy; 2026 VastuSpaze. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
export default Footer;