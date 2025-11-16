import React from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  List,
  ListItemButton,
  ListItemText,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ReportImageModal = ({ open, onClose, files }) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center",color:'#0FB7A4' }}>
        Report Images Files
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            marginLeft: "auto",
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <List disablePadding>
          {files.map((file, index) => {
            const fileUrl = file.ImageFile;
            return (
              <a
                key={index}
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <ListItemButton
                  sx={{
                    borderBottom: "1px solid #eee",
                    bgcolor: index % 2 === 0 ? "grey.100" : "white", // alternate color
                    "&:hover": {
                      bgcolor: "grey.200",
                    },
                  }}
                >
                  <ListItemText
                    primary={`File ${index + 1}`}
                    secondary={fileUrl.endsWith(".pdf") ? "PDF File" : "Image File"}
                  />
                </ListItemButton>
              </a>
            );
          })}
        </List>
      </DialogContent>
    </Dialog>
  );
};

export default ReportImageModal;
