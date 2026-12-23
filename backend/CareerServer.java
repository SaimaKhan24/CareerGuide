
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class CareerServer {

    public static void main(String[] args) throws IOException {

        HttpServer server = HttpServer.create(
            new InetSocketAddress(8081), 0
        );

        server.createContext("/api/career", exchange -> {

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Origin", "*"
            );

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Methods", "GET, POST, OPTIONS"
            );

            exchange.getResponseHeaders().set(
                "Access-Control-Allow-Headers", "Content-Type"
            );

            if (exchange.getRequestMethod().equals("OPTIONS")) {
                exchange.sendResponseHeaders(204, -1);
                exchange.close();
                return;
            }

            String response;

            if (exchange.getRequestMethod().equals("POST")) {

                String requestBody = new String(
                    exchange.getRequestBody().readAllBytes(),
                    StandardCharsets.UTF_8
                );

                System.out.println("Student Information Received:");

String name = requestBody.split("\"name\":\"")[1].split("\"")[0];

String education = requestBody.split("\"education\":\"")[1].split("\"")[0];

String skills = requestBody.split("\"skills\":\"")[1].split("\"")[0];

String interests = requestBody.split("\"interests\":\"")[1].split("\"")[0];

System.out.println("Name: " + name);
System.out.println("Education: " + education);
System.out.println("Skills: " + skills);
System.out.println("Interests: " + interests);

String recommendation = "";

String data = (skills + " " + interests).toLowerCase();
String careerDetails = "";

int softwareScore = 0;
int dataScore = 0;
int aiScore = 0;
int webScore = 0;
int designScore = 0;
int cyberScore = 0;
int cloudScore = 0;

if (data.contains("java")) softwareScore += 3;
if (data.contains("python")) {
    softwareScore += 2;
    dataScore += 2;
    aiScore += 2;
}
if (data.contains("programming")) softwareScore += 2;
if (data.contains("problem solving")) softwareScore += 2;

if (data.contains("data")) dataScore += 3;
if (data.contains("analytics")) dataScore += 3;
if (data.contains("statistics")) dataScore += 2;
if (data.contains("sql")) dataScore += 2;

if (data.contains("ai")) aiScore += 3;
if (data.contains("machine learning")) aiScore += 3;

if (data.contains("html")) webScore += 3;
if (data.contains("css")) webScore += 3;
if (data.contains("javascript")) webScore += 3;
if (data.contains("web")) webScore += 2;

if (data.contains("design")) designScore += 3;
if (data.contains("creativity")) designScore += 2;
if (data.contains("figma")) designScore += 3;

if (data.contains("cybersecurity")) cyberScore += 3;
if (data.contains("networking")) cyberScore += 2;
if (data.contains("security")) cyberScore += 2;

if (data.contains("cloud")) cloudScore += 3;
if (data.contains("aws")) cloudScore += 3;
if (data.contains("azure")) cloudScore += 3;

StringBuilder recommendations = new StringBuilder();

java.util.Map<String, Integer> scores = new java.util.LinkedHashMap<>();

scores.put("Software Developer", softwareScore);
scores.put("Data Analyst", dataScore);
scores.put("AI/ML Engineer", aiScore);
scores.put("Web Developer", webScore);
scores.put("UI/UX Designer", designScore);
scores.put("Cybersecurity Analyst", cyberScore);
scores.put("Cloud Engineer", cloudScore);

java.util.List<java.util.Map.Entry<String, Integer>> rankedCareers =
    new java.util.ArrayList<>(scores.entrySet());

rankedCareers.removeIf(entry -> entry.getValue() == 0);

rankedCareers.sort(
    (a, b) -> b.getValue().compareTo(a.getValue())
);

for (java.util.Map.Entry<String, Integer> career : rankedCareers) {
    recommendations.append(career.getKey())
        .append(" (")
        .append(career.getValue())
        .append(" points), ");
}

if (recommendations.length() == 0) {
    recommendations.append("Explore Web Development");
} else {
    recommendations.setLength(recommendations.length() - 2);
}

System.out.println("Ranked Careers: " + recommendations);
if (softwareScore > 0) {
    careerDetails += "\nSoftware Developer: Develops software applications."
        + "\nRequired Skills: Java, Python, DSA, Problem Solving."
        + "\nRoadmap: Learn programming, DSA, databases and build projects.";
}

if (dataScore > 0) {
    careerDetails += "\nData Analyst: Analyses data to find useful information."
        + "\nRequired Skills: Python, SQL, Excel, Statistics."
        + "\nRoadmap: Learn Excel, SQL, Python and data visualization.";
}

if (aiScore > 0) {
    careerDetails += "\nAI/ML Engineer: Develops intelligent systems."
        + "\nRequired Skills: Python, Mathematics, Machine Learning."
        + "\nRoadmap: Learn Python, Statistics and Machine Learning.";
}

if (webScore > 0) {
    careerDetails += "\nWeb Developer: Builds and maintains websites."
        + "\nRequired Skills: HTML, CSS, JavaScript, React."
        + "\nRoadmap: Learn HTML, CSS, JavaScript and React.";
}

if (designScore > 0) {
    careerDetails += "\nUI/UX Designer: Designs user-friendly digital experiences."
        + "\nRequired Skills: Figma, Wireframing, Prototyping."
        + "\nRoadmap: Learn design principles, Figma and prototyping.";
}

if (cyberScore > 0) {
    careerDetails += "\nCybersecurity Analyst: Helps protect computer systems."
        + "\nRequired Skills: Networking, Linux, Security Basics."
        + "\nRoadmap: Learn networking, Linux and cybersecurity fundamentals.";
}

if (cloudScore > 0) {
    careerDetails += "\nCloud Engineer: Manages cloud-based systems."
        + "\nRequired Skills: AWS, Azure, Linux, Networking."
        + "\nRoadmap: Learn Linux, networking and cloud platforms.";
}

System.out.println("Career Details: " + careerDetails);


                response =
    "{\"message\":\"Your recommended careers: " 
    + recommendations.toString()
    + "\",\"details\":\""
    + careerDetails.replace("\n", "\\n").replace("\"", "\\\"")
    + "\"}";

            } else {

                response =
                    "{\"message\":\"Use POST to send student information.\"}";
            }

            exchange.getResponseHeaders().set(
                "Content-Type", "application/json"
            );

            byte[] data = response.getBytes(StandardCharsets.UTF_8);

            exchange.sendResponseHeaders(200, data.length);

            try (OutputStream output = exchange.getResponseBody()) {
                output.write(data);
            }
        });

        server.start();

        System.out.println("Career Guide Backend is running!");
        System.out.println("Open http://localhost:8081/api/career");
    }
}
