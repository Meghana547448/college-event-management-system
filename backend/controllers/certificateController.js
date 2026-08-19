const PDFDocument = require("pdfkit");
const Registration = require("../models/Registration");

const downloadCertificate = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id)
      .populate("student")
      .populate("event");

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    if (!registration.attendance) {
      return res.status(400).json({
        message: "Attendance not marked. Certificate cannot be generated.",
      });
    }

    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
    });

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Certificate.pdf`
    );

    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(res);

    // Title
    doc
      .fontSize(24)
      .fillColor("#0d47a1")
      .text("CERTIFICATE OF PARTICIPATION", {
        align: "center",
      });

    doc.moveDown(2);

    doc
      .fontSize(16)
      .fillColor("black")
      .text("This is to certify that", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(22)
      .fillColor("#2E7D32")
      .text(registration.student.name, {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(16)
      .fillColor("black")
      .text(`USN : ${registration.student.usn}`, {
        align: "center",
      });

    doc.moveDown(2);

    doc.text(
      "has successfully participated in",
      {
        align: "center",
      }
    );

    doc.moveDown();

    doc
      .fontSize(20)
      .fillColor("#1565C0")
      .text(registration.event.eventName, {
        align: "center",
      });

    doc.moveDown(2);

    doc
      .fontSize(15)
      .fillColor("black")
      .text(
        `Venue : ${registration.event.venue}`,
        {
          align: "center",
        }
      );

    doc.text(
      `Date : ${new Date(
        registration.event.date
      ).toLocaleDateString()}`,
      {
        align: "center",
      }
    );

    doc.text(
      `Organizer : ${registration.event.organizer}`,
      {
        align: "center",
      }
    );

    doc.moveDown(4);

    doc.text(
      "________________________",
      {
        align: "right",
      }
    );

    doc.text("Coordinator", {
      align: "right",
    });

    doc.end();

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  downloadCertificate,
};