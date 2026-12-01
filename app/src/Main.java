/** Entry point of the program. Lets the user choose between the customer view and the admin view, so Leasr can be run from the
 * command line without BlueJ. Both views share the same controller, so products added in the admin view appear in the customer view.
 * @author (Max) @version (01/12/2026) */
public class Main
{
    public static void main(String[] args) {
        Controller controller = new Controller();
        viewClass view = new viewClass();
        boolean exitProgram = false;

        while (!exitProgram) {
            view.showSimpleMessage("\n===== Welcome to Leasr =====\n\n1. Customer view \n2. Admin view \n3. Exit \n\nYour choice: ");

            switch (view.getUserChoice()) {
                case 1:
                    controller.customerView();
                    break;
                case 2:
                    controller.adminView();
                    break;
                case 3:
                    exitProgram = true;
                    view.showSimpleMessage("\nGoodbye!\n");
                    break;
                default:
                    view.showSimpleMessage("Invalid choice. Please enter 1, 2 or 3.");
                    break;
            }
        }
    }
}
