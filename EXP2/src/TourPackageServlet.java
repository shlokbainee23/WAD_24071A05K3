import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class TourPackageServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");
        response.setCharacterEncoding("UTF-8");

        String customerName = request.getParameter("customerName");
        String tourPackage = request.getParameter("tourPackage");
        int travelers = Integer.parseInt(request.getParameter("travelers"));

        int costPerPerson = 0;
        String packageName = "";

        if ("beach".equals(tourPackage)) {
            packageName = "Beach Tour";
            costPerPerson = 5000;
        } else if ("mountain".equals(tourPackage)) {
            packageName = "Mountain Tour";
            costPerPerson = 7000;
        } else if ("city".equals(tourPackage)) {
            packageName = "City Tour";
            costPerPerson = 4000;
        } else if ("adventure".equals(tourPackage)) {
            packageName = "Adventure Tour";
            costPerPerson = 9000;
        }

        int totalCost = costPerPerson * travelers;

        PrintWriter out = response.getWriter();
        out.println("<html>");
        out.println("<head>");
        out.println("<meta charset=\"UTF-8\">");
        out.println("<title>Safar Tourism App - Cost Result</title>");
        out.println("<style>");
        out.println("body { min-height: 100vh; margin: 0; padding-left: 48px; }");
        out.println("footer { position: fixed; bottom: 50px; left: 0; width: 100%; display: flex; justify-content: center; }");
        out.println("footer p { margin: 0; padding-left: 48px; }");
        out.println("</style>");
        out.println("</head>");
        out.println("<body>");
        out.println("<h2>Safar Tourism App - Package Cost Calculator</h2>");
        out.println("<p><b>Customer Name:</b> " + customerName + "</p>");
        out.println("<p><b>Selected Package:</b> " + packageName + "</p>");
        out.println("<p><b>Number of Travelers:</b> " + travelers + "</p>");
        out.println("<p><b>Cost Per Person:</b> Rs. " + costPerPerson + "</p>");
        out.println("<p><b>Total Cost:</b> Rs. " + totalCost + "</p>");
        out.println("<br><a href='index.html'>Back to Form</a>");
        out.println("<footer><p>\u00A9 SAFAR TOURISM APP \u00B7 24071A05K3</p></footer>");
        out.println("</body>");
        out.println("</html>");
    }
}
