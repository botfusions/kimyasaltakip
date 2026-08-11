const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = "https://lsppsvspgpifuirzxqic.supabase.co";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkUserRole() {
  const { data: users, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", "selam@botfusions.com")
    .single();

  if (error) {
    console.error("Error fetching user:", error);
  } else {
    console.log("User Role Info:", users);
  }
}

checkUserRole();
