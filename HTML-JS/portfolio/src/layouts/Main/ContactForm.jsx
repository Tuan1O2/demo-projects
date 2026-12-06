import { useRef, useState } from "react";
import EmailJS from "@emailjs/browser";
import { yupResolver } from "@hookform/resolvers/yup";
import SendIcon from "@mui/icons-material/Send";
import { CircularProgress, Stack } from "@mui/material";
import { TextareaAutosizeElement, useForm } from "react-hook-form-mui";
import toast from "react-hot-toast";

import Button from "@components/ui/Button";
import TextField from "@components/ui/TextField";
import { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } from "@constants/envUrl";
import schema from "@utils/schema";

export default function ContactForm() {
  const txtInputSx = {
    backgroundColor: '#262626',
    '.MuiInputLabel-root': { color: 'cyan' },
    '.MuiInputBase-input': { color: '#fff' },
    '.MuiInputLabel-root.Mui-focused': { color: 'cyan' },
    '.MuiFilledInput-underline:after': { borderBottom: '0' }
  }

  // handle send mail
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });
  const formRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const handleSendMail = (data) => {
    if (!formRef.current) return;

    if (data.emailFrom.includes('quangtuan496@gmail.com')) // check own mail
      toast.error("Please enter another email")
    else {
      setIsLoading(true)
      EmailJS.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
        .then(() => {
          setIsLoading(false);
          toast.success("Thank you for contacting me and I shall respond soon🫰");
        }, () => {
          setIsLoading(false);
          toast.error("Mail is not been sent, please try again")
        })
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(handleSendMail)}
      noValidate
    >
      <Stack spacing={2}>
        <div className="flex flex-col gap-4">
          <TextField
            name="emailFrom"
            label="Email"
            type="email"
            sx={txtInputSx}
            control={control}
          />
          <TextField
            name="subject"
            label="Subject"
            type=""
            sx={txtInputSx}
            control={control}
          />
          <TextareaAutosizeElement
            name="message"
            label="Message"
            resizeStyle="vertical"
            rows={3}
            variant="filled"
            size="small"
            className="rounded-lg"
            fullWidth
            sx={txtInputSx}
            control={control}
          />
        </div>
        {isLoading ? (
          <CircularProgress size={20} sx={{ color: 'cyan' }} />
        ) : (
          <Button type="submit" endIcon={<SendIcon />}>Send</Button>
        )}
      </Stack>
    </form>
  );
}

