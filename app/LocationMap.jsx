const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2799.9805887106354!2d-75.6943794229922!3d45.4298926357262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce05029c3d3c51%3A0xa604eac46dea4d00!2s293%20Dalhousie%20St%20%23101%2C%20Ottawa%2C%20ON%20K1N%207E5%2C%20Canada!5e0!3m2!1sen!2s!4v1796828479403!5m2!1sen!2s';

export const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=293%20Dalhousie%20Street%2C%20Unit%20101%2C%20Ottawa';

export default function LocationMap({ className }) {
  return (
    <iframe title="Google Maps location for Bun & Patty" src={mapEmbed} width={600} height={450}
      className={className} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
  );
}
